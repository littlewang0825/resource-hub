// 主逻辑：维护状态、筛选、分页、轮播、路由与事件绑定

const state = {
  keyword: "",
  category: "全部",
  page: 1,
  pageSize: 4,
  carouselIndex: 0
};

const categories = ["全部", "文学", "科技", "历史", "艺术"];

// 获取数据：通过 URL 参数 ?simulateError=1 模拟加载失败
function fetchData() {
  const params = new URLSearchParams(window.location.search);
  const shouldFail = params.get("simulateError") === "1";

  if (shouldFail) {
    return {
      ok: false,
      data: []
    };
  }

  return {
    ok: true,
    data: window.resourceData || []
  };
}

function getFilteredData(data) {
  const keyword = state.keyword.trim().toLowerCase();

  return data.filter((item) => {
    const matchCategory =
      state.category === "全部" || item.category === state.category;
    const matchKeyword =
      !keyword ||
      item.title.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword);

    return matchCategory && matchKeyword;
  });
}

function getPagedData(list) {
  const start = (state.page - 1) * state.pageSize;
  return list.slice(start, start + state.pageSize);
}

function updateView() {
  const result = fetchData();

  if (!result.ok) {
    showErrorState(true);
    document.getElementById("resourceList").innerHTML = "";
    document.getElementById("pagination").innerHTML = "";
    document.getElementById("emptyState").classList.add("hidden");
    return;
  }

  showErrorState(false);

  const filtered = getFilteredData(result.data);
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));

  // 筛选后页码超出范围时重置到最后一页
  if (state.page > totalPages) {
    state.page = totalPages;
  }

  const paged = getPagedData(filtered);
  document.getElementById("listTitle").textContent =
    state.category === "全部" ? "全部资源" : `${state.category}资源`;

  renderList(paged, state.keyword);
  renderPagination(state.page, totalPages, (newPage) => {
    state.page = newPage;
    updateView();
  });

  renderCategories(categories, state.category, (category) => {
    state.category = category;
    state.page = 1; // 切换分类后重置到第一页
    updateView();
  });

  const featuredList = result.data.filter((item) => item.featured);
  renderCarousel(featuredList, state.carouselIndex);
}

function startCarousel() {
  setInterval(() => {
    const result = fetchData();
    if (!result.ok) return;

    const featuredList = result.data.filter((item) => item.featured);
    if (!featuredList.length) return;

    state.carouselIndex = (state.carouselIndex + 1) % featuredList.length;
    renderCarousel(featuredList, state.carouselIndex);
  }, 3000);
}

function handleHashChange() {
  const hash = window.location.hash;

  if (hash.startsWith("#detail/")) {
    const id = Number(hash.split("/")[1]);
    const result = fetchData();
    const item = result.ok
      ? result.data.find((resource) => resource.id === id)
      : null;

    if (item) {
      renderDetail(item);
      toggleView("detail");
      return;
    }
  }

  toggleView("list");
}

function bindEvents() {
  const searchInput = document.getElementById("searchInput");

  // 防抖搜索
  searchInput.addEventListener(
    "input",
    debounce((event) => {
      state.keyword = event.target.value;
      state.page = 1; // 搜索后重置到第一页
      updateView();
    }, 300)
  );

  // 列表点击使用事件委托
  document.getElementById("resourceList").addEventListener("click", (event) => {
    const itemElement = event.target.closest(".resource-item");
    if (!itemElement) return;

    const id = itemElement.dataset.id;
    window.location.hash = `#detail/${id}`;
  });

  document.getElementById("backToList").addEventListener("click", () => {
    window.location.hash = "";
  });

  document.getElementById("prevSlide").addEventListener("click", () => {
    const result = fetchData();
    if (!result.ok) return;
    const featuredList = result.data.filter((item) => item.featured);
    if (!featuredList.length) return;

    state.carouselIndex =
      (state.carouselIndex - 1 + featuredList.length) % featuredList.length;
    renderCarousel(featuredList, state.carouselIndex);
  });

  document.getElementById("nextSlide").addEventListener("click", () => {
    const result = fetchData();
    if (!result.ok) return;
    const featuredList = result.data.filter((item) => item.featured);
    if (!featuredList.length) return;

    state.carouselIndex = (state.carouselIndex + 1) % featuredList.length;
    renderCarousel(featuredList, state.carouselIndex);
  });

  window.addEventListener("hashchange", handleHashChange);
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  updateView();
  startCarousel();
  handleHashChange();
});