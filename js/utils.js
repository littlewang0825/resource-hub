// 工具函数集合

// 防抖：输入停止 delay 毫秒后才执行 fn
function debounce(fn, delay) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 转义 HTML，防止标题里出现特殊字符破坏页面
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 关键词高亮：把匹配到的关键词包上 <mark>
function highlightText(text, keyword) {
  const safeText = escapeHtml(text);
  const safeKeyword = escapeHtml(keyword).trim();
  if (!safeKeyword) return safeText;

  const escapedKeyword = safeKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedKeyword})`, "gi");
  return safeText.replace(regex, "<mark>$1</mark>");
}