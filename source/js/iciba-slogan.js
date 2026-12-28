// 金山词霸每日一句。仅 Fluid 首页包含这个占位元素。
(function () {
  'use strict';

  const slogan = document.getElementById('iciba-slogan');
  if (!slogan) return;

  // 接口不返回跨域响应头。在隔离的子页面运行 JSONP，只接收纯文本。
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.srcdoc = `
    <script>
      function dailyQuote({ note, content }) {
        parent.postMessage({ note, content }, '*');
      }
    </script>
    <script src="https://open.iciba.com/dsapi/?callback=dailyQuote" referrerpolicy="no-referrer"></script>`;

  function cleanup() {
    clearTimeout(timeout);
    window.removeEventListener('message', onQuote);
    frame.remove();
  }

  function onQuote(event) {
    if (event.source !== frame.contentWindow) return;
    const { note, content } = event.data || {};
    cleanup();
    if (typeof note !== 'string' || !note.trim()) return;

    slogan.textContent = note.trim();
    if (typeof content === 'string' && content.trim()) {
      const english = document.createElement('span');
      english.lang = 'en';
      english.textContent = content.trim();
      slogan.append(english);
    }
  }

  // 未收到有效数据时保留配置中的站名。
  const timeout = setTimeout(cleanup, 5000);
  window.addEventListener('message', onQuote);
  document.body.append(frame);
})();
