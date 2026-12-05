const { storage, gS } = require('./storage');
const { mainSetting } = require('./setting');
const { confirm, alert } = require('./dialog/dialog_utils');

function resetPage() {
  confirm('确定要恢复初始页面吗？当前设置、快捷链接和链接分组将被恢复为默认状态。', ok => {
    if (!ok) return;
    const all = gS();
    all.setting = {};
    all.hello = {};
    storage('link').clear();
    alert('已恢复初始页面，即将刷新。', () => location.reload());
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
