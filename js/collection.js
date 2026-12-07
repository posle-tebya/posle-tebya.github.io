/* ПОСЛЕ ТЕБЯ — каталог: фильтры, поиск, сортировка, избранное. */
(function () {
  "use strict";
  const PT = window.PT;
  if (!PT) return;
  const { $, $$, byId, renderProducts, getFavs, openProduct, toast } = PT;
  const params = new URLSearchParams(location.search);

  const state = {
    filter: params.get("collection") || "all",
    q: params.get("q") || "",
    sort: params.get("sort") || "featured",
    favorites: params.get("favorites") === "1"
  };
  if (state.favorites) state.filter = "favorites";

  const grid = $("#catalog-grid");
  const empty = $("#catalog-empty");
  const countEl = $("#catalog-count");
  const search = $("#catalog-search");
  const sort = $("#catalog-sort");
  const emptyText = $("#catalog-empty-text");

  function plural(n, one, few, many) {
    const n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return few;
    return many;
  }

  function matches(p) {
    if (state.filter === "favorites") {
      if (getFavs().indexOf(p.id) === -1) return false;
    } else if (state.filter !== "all" && p.collection !== state.filter) {
      return false;
    }
    if (state.q) {
      const c = PT.collectionOf(p);
      const hay = [p.name, p.tagline, p.family, c.name, c.latin, p.notes.top.join(" "), p.notes.heart.join(" "), p.notes.base.join(" ")].join(" ").toLowerCase();
      if (hay.indexOf(state.q.toLowerCase()) === -1) return false;
    }
    return true;
  }

  function sortList(list) {
    const l = list.slice();
    if (state.sort === "price-asc") l.sort((a, b) => a.price100 - b.price100);
    else if (state.sort === "price-desc") l.sort((a, b) => b.price100 - a.price100);
    else if (state.sort === "name") l.sort((a, b) => a.name.localeCompare(b.name, "fr"));
    else if (state.sort === "new") l.sort((a, b) => b.year - a.year);
    return l;
  }

  function syncUrl() {
    const u = new URL(location.href);
    u.search = "";
    if (state.filter !== "all" && state.filter !== "favorites") u.searchParams.set("collection", state.filter);
    if (state.filter === "favorites") u.searchParams.set("favorites", "1");
    if (state.q) u.searchParams.set("q", state.q);
    if (state.sort !== "featured") u.searchParams.set("sort", state.sort);
    history.replaceState(null, "", u.pathname + (u.search || ""));
  }

  function render() {
    const list = sortList(window.PRODUCTS.filter(matches));
    renderProducts(grid, list);
    const n = list.length;
    countEl.textContent = n ? `${n} ${plural(n, "аромат", "аромата", "ароматов")}` : "Ничего не найдено";
    empty.hidden = n > 0;
    if (!n) {
      emptyText.textContent = state.filter === "favorites"
        ? "Вы ещё ничего не добавили. Нажмите на сердце у аромата — и он появится здесь."
        : "Попробуйте изменить коллекцию или поисковый запрос.";
    }
    $$(".chip").forEach((c) => {
      const on = (state.filter === "favorites" && c.dataset.filter === "favorites") || (state.filter === c.dataset.filter);
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $("#fav-chip-count").textContent = getFavs().length ? `(${getFavs().length})` : "";
    syncUrl();
  }

  function setFilter(f) {
    state.filter = f;
    state.favorites = f === "favorites";
    render();
  }

  $$(".chip").forEach((c) => c.addEventListener("click", () => setFilter(c.dataset.filter)));

  let t = null;
  search.value = state.q;
  search.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.q = search.value.trim(); render(); }, 140);
  });

  sort.value = state.sort;
  sort.addEventListener("change", () => { state.sort = sort.value; render(); });

  document.addEventListener("favoriteschange", () => {
    if (state.filter === "favorites") render();
    else {
      $("#fav-chip-count").textContent = getFavs().length ? `(${getFavs().length})` : "";
    }
  });

  render();

  const direct = params.get("product");
  if (direct && byId(direct)) setTimeout(() => openProduct(direct), 60);
})();
