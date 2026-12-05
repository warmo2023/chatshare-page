const { storage, gS } = require('./storage');
const { mainSetting } = require('./setting');
const { confirm, alert } = require('./dialog/dialog_utils');

async function clearSiteData() {
  try { localStorage.clear(); } catch (e) {}
  try { sessionStorage.clear(); } catch (e) {}
  try { await localforage.clear(); } catch (e) {}
  try {
    if (window.indexedDB && indexedDB.databases) {
      const databases = await indexedDB.databases();
      await Promise.all(databases.filter(db => db.name).map(db => new Promise(resolve => {
        const request = indexedDB.deleteDatabase(db.name);
        request.onsuccess = request.onerror = request.onblocked = resolve;
      })));
    }
  } catch (e) {}
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(key => caches.delete(key)));
    }
  } catch (e) {}
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map(registration => registration.unregister()));
    }
  } catch (e) {}
}

function resetPage() {
  confirm('确定要完全清理当前站点数据吗？这会删除设置、快捷链接、壁纸、缓存和离线文件，且无法撤销。', ok => {
    if (!ok) return;
    clearSiteData().then(() => {
      alert('当前站点可由网页清理的数据已删除。浏览器不允许网页直接清除全部 Cookie 或全局缓存；如果刷新后仍未更新，请点击地址栏左侧的网站信息图标，在“Cookie 和网站权限/网站数据”中删除本站数据，或按 Ctrl+Shift+Delete 清理缓存，然后重新打开页面。', () => {
        location.replace(location.pathname + '?fresh=' + Date.now());
      });
    });
  });
}

function openLinkSettings() {
  mainSetting.open();
  setTimeout(() => {
    const groups = document.querySelectorAll('.setting-group');
    for (const group of groups) {
      const title = group.querySelector('.setting-group-title');
      if (title && title.textContent.trim() === '链接') {
        group.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
    }
  }, 80);
}

window.chatshareControls = { resetPage, openLinkSettings };
window.addEventListener('message', event => {
  if (!event.data || event.data.source !== 'chatshare-extension') return;
  if (event.data.action === 'reset-page') resetPage();
  if (event.data.action === 'link-settings') openLinkSettings();
});

module.exports = window.chatshareControls;
