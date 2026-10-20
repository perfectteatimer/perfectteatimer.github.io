const get = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('.jump a')];

// Opening the draft directly from disk requires explicit file names.
if (location.protocol === 'file:') {
  for (const tab of tabs) tab.href += 'index.html';
}

function followLegacyLink() {
  const section = location.hash === '#outside' ? 'hobbies' : location.hash.slice(1);
  if (section === 'projects' && get('projects')) {
    get('projects').open = true;
    return;
  }
  const tab = tabs.find(link => link.dataset.section === section);
  if (tab && !tab.hasAttribute('aria-current')) location.replace(tab.href);
}
followLegacyLink();
window.addEventListener('hashchange', followLegacyLink);

get('to-top').onclick = () => {
  document.querySelector('.contacts a').focus({preventScroll:true});
  get('top').scrollIntoView();
};

function showContact(forCV) {
  get('contact-title').textContent = forCV ? 'Get my CV' : 'Email';
  get('cv-message').hidden = !forCV;
  get('contact-dialog').showModal();
}
get('email').onclick = () => showContact(false);
get('reach-out')?.addEventListener('click', () => showContact(false));
get('get-cv').onclick = () => showContact(true);
