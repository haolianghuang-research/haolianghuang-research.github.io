const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('.project')];
const count = document.querySelector('#project-count');

if (filters && projects.length) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const category = button.dataset.filter;
    let visible = 0;
    projects.forEach(project => {
      const categories = (project.dataset.categories || project.dataset.category || '').split(/\s+/);
      project.hidden = category !== 'all' && !categories.includes(category);
      if (!project.hidden) visible += 1;
    });
    filters.querySelectorAll('button').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    count.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
  });
}

// Keep both approved portraits available without automatically rotating them.
const portraitPicker = document.querySelector('.portrait-picker');
const profilePhoto = document.querySelector('#profile-photo');
if (portraitPicker && profilePhoto) {
  portraitPicker.hidden = false;
  portraitPicker.addEventListener('click', event => {
    const button = event.target.closest('button[data-portrait-src]');
    if (!button) return;
    profilePhoto.src = button.dataset.portraitSrc;
    profilePhoto.alt = button.dataset.portraitAlt;
    portraitPicker.querySelectorAll('button').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
}

const copyWechat = document.querySelector('[data-copy-wechat]');
const wechatCopyStatus = document.querySelector('#wechat-copy-status');
if (copyWechat && wechatCopyStatus && navigator.clipboard?.writeText) {
  copyWechat.hidden = false;
  let resetCopyLabel;
  copyWechat.addEventListener('click', async () => {
    clearTimeout(resetCopyLabel);
    copyWechat.disabled = true;
    wechatCopyStatus.textContent = '';
    try {
      await navigator.clipboard.writeText(copyWechat.dataset.copyWechat);
      copyWechat.textContent = 'Copied';
      wechatCopyStatus.textContent = 'WeChat ID copied.';
    } catch {
      copyWechat.textContent = 'Copy';
      wechatCopyStatus.textContent = 'Could not copy. Select the WeChat ID to copy it manually.';
    } finally {
      copyWechat.disabled = false;
      resetCopyLabel = setTimeout(() => { copyWechat.textContent = 'Copy'; }, 2000);
    }
  });
}
