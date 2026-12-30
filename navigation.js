// Keep previously shared journal links working after the page split.
if (location.pathname === '/' || location.pathname === '/index.html') {
  if (location.hash === '#my-life-with-christ') location.replace('/apps.html#my-life-with-christ');
}
const button = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-navigation');
const mobile = window.matchMedia('(max-width: 40rem)');
function closeMenu(returnFocus = false) {
  nav.classList.remove('is-open');
  button.setAttribute('aria-expanded', 'false');
  if (returnFocus) button.focus();
}
button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
mobile.addEventListener('change', () => closeMenu(nav.contains(document.activeElement) && mobile.matches));
document.documentElement.classList.add('js');

// Contact: copy the address without opening an email app. About page only, so
// everything below is guarded on the button being present.
const copyButton = document.querySelector('#contact-copy');
if (copyButton) {
  const address = document.querySelector('#contact-email');
  const status = document.querySelector('#contact-copy-status');
  let restore;
  // The live region is in the DOM, and empty, before the first message: that is
  // what makes a screen reader announce the text when it arrives. Clearing it
  // and re-inserting on a timer means a second press of the same button
  // announces again -- writing an identical string mutates nothing.
  const say = message => {
    clearTimeout(restore);
    status.textContent = '';
    restore = setTimeout(() => { status.textContent = message; }, 80);
  };
  const selectAddress = () => {
    const selection = window.getSelection();
    if (!selection || !document.createRange) return false;
    const range = document.createRange();
    range.selectNodeContents(address);
    selection.removeAllRanges();
    selection.addRange(range);
    return true;
  };
  // Clipboard access is absent on insecure origins and can reject even where it
  // exists, so every failure lands here rather than leaving a silent button.
  const fallback = () => {
    say(selectAddress()
      ? 'Could not copy automatically. The address is selected — press Control or Command and C to copy it.'
      : 'Could not copy automatically. Select the address above and copy it.');
  };
  copyButton.addEventListener('click', () => {
    const text = address.textContent.trim();
    let writing;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
      writing = navigator.clipboard.writeText(text);
    } catch (error) {
      fallback();
      return;
    }
    Promise.resolve(writing).then(() => say('Copied'), fallback);
  });
  // Plain text is not selectable from the keyboard on its own, so Enter or
  // Space on the focused address selects the whole of it.
  address.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'Spacebar') return;
    event.preventDefault();
    if (selectAddress()) say('Address selected — press Control or Command and C to copy it.');
  });
}
