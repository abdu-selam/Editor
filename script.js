document.addEventListener('readystatechange', () => {
  if (document.readyState === 'complete') {
    const loadingElem = document.querySelector('.loader-anim');
    loadingElem.classList.add('load-complete');
  }
})