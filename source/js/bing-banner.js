// 首页背景使用必应中国每日一图。没有成功载入图片时保留 Fluid 的本地背景。
(function () {
  'use strict';

  const banner = document.getElementById('banner');
  if (!banner || !document.querySelector('main .index-card')) return;

  const API = 'https://bing.biturl.top/?resolution=1920&format=json&index=0&mkt=zh-CN';
  const STORAGE_KEY = 'bing-banner-cache-v2';
  // 中国区图片的 end_date 对应北京时间的展示日期。
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' }).replace(/-/g, '');

  function readCache() {
    try {
      const item = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (item && item.end_date === today && item.url) return item;
    } catch {
      // 禁用本地存储时仍然可以直接获取图片。
    }
  }

  async function loadBanner() {
    let item = readCache();
    if (!item) {
      const response = await fetch(API, { cache: 'no-store', signal: AbortSignal.timeout(6000) });
      if (!response.ok) return;
      item = await response.json();
    }

    const url = new URL(item.url);
    if (!['https://www.bing.com', 'https://cn.bing.com'].includes(url.origin)) return;

    const image = new Image();
    image.src = url.href;
    await image.decode();
    banner.style.backgroundImage = 'url("' + url.href + '")';

    if (item.copyright) {
      const credit = document.createElement('span');
      credit.className = 'bing-credit';
      credit.textContent = item.copyright;
      // Fluid 只对 #banner 做视差位移，署名跟随页头底边。
      banner.parentElement.classList.add('has-bing-credit');
      banner.after(credit);
    }

    if (item.end_date === today) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(item));
      } catch {
        // 缓存不可用不影响已显示的图片。
      }
    }
  }

  loadBanner().catch(() => {
    // 网络或图片解码失败时不替换本地背景。
  });
})();
