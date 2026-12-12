(() => {
  'use strict';
  // The copied admin stores school data in this browser. Make that clear to operators.
  function markAdminDemo() {
    const main = document.querySelector('.admin-main');
    if (!main || main.querySelector('.admin-demo-notice')) return;
    const notice = document.createElement('div');
    notice.className = 'admin-demo-notice';
    notice.setAttribute('role', 'status');
    notice.textContent = 'Local preview: schools and enquiries are stored in this browser only. Use a secure shared system before entering real student information.';
    main.prepend(notice);
  }
  const observer = new MutationObserver(markAdminDemo);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  markAdminDemo();
})();
