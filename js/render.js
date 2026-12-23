// 渲染相关函数：只负责根据数据生成 HTML，不处理业务状态

function renderCategories(categories, activeCategory, onSelect) {
  const categoryList = document.getElementById("categoryList");
  categoryList.innerHTML = "";

  categories.forEach((category) => {
    const li = document.createElement("li");
    li.textContent = category;
    li.dataset.category = category;
    if (category === activeCategory) {
      li.classList.add("active");
    }
    li.addEventListener("click", () => onSelect(category));
    categoryList.appendChild(li);
  });
}

function renderCarousel(featuredList, index) {
  const carouselContent = document.getElementById("carouselContent");
  if (!featuredList.length) {
    carouselContent.textContent = "暂无推荐内容";
    return;
  }

  const item = featuredList[index % featuredList.length];
  carouselContent.innerHTML = `
    <strong>推荐：${escapeHtml(item.title)}</strong>
    <p>${escapeHtml(item.description)}</p>
    <span class="tag">${escapeHtml(item.category)}</span>
  `;
}

function renderList(list, keyword) {
  const resourceList = document.getElementById("resourceList");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");

  resourceList.innerHTML = "";
  resultCount.textContent = `共 ${list.length} 条`;

  if (list.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  list.forEach((item) => {
    const li = document.createElement("li");
    li.className = "resource-item";
    li.dataset.id = item.id;

    li.innerHTML = `
      <h3>${highlightText(item.title, keyword)}</h3>
      <p>${highlightText(item.description, keyword)}</p>
      <p>作者：${escapeHtml(item.author)} <span class="tag">${escapeHtml(item.category)}</span></p>
    `;
    resourceList.appendChild(li);
  });
}

function renderPagination(page, totalPages, onPageChange) {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  const prevButton = document.createElement("button");
  prevButton.textContent = "上一页";
  prevButton.disabled = page <= 1;
  prevButton.addEventListener("click", () => onPageChange(page - 1));

  const pageInfo = document.createElement("span");
  pageInfo.textContent = `第 ${page} / ${Math.max(totalPages, 1)} 页`;

  const nextButton = document.createElement("button");
  nextButton.textContent = "下一页";
  nextButton.disabled = page >= totalPages;
  nextButton.addEventListener("click", () => onPageChange(page + 1));

  pagination.appendChild(prevButton);
  pagination.appendChild(pageInfo);
  pagination.appendChild(nextButton);
}

function renderDetail(item) {
  const detailContent = document.getElementById("detailContent");
  detailContent.innerHTML = `
    <h2>${escapeHtml(item.title)}</h2>
    <p><strong>分类：</strong>${escapeHtml(item.category)}</p>
    <p><strong>作者：</strong>${escapeHtml(item.author)}</p>
    <p><strong>简介：</strong>${escapeHtml(item.description)}</p>
  `;
}

function showErrorState(show) {
  const errorState = document.getElementById("errorState");
  if (show) {
    errorState.classList.remove("hidden");
  } else {
    errorState.classList.add("hidden");
  }
}

function toggleView(viewName) {
  const listView = document.getElementById("listView");
  const detailView = document.getElementById("detailView");

  if (viewName === "detail") {
    listView.classList.add("hidden");
    detailView.classList.remove("hidden");
  } else {
    detailView.classList.add("hidden");
    listView.classList.remove("hidden");
  }
}