import {init} from './animation.js';

document.addEventListener('readystatechange', () => {
  if (document.readyState === 'complete') {
    const loadingElem = document.querySelector('.loader-anim');
    loadingElem.classList.add('load-complete');
    
    document.querySelector('#app').style.display = 'block';
    
    document.querySelector('.play').addEventListener('click',(e)=>{
      e.target.style.visibility = 'hidden';
      document.querySelector('.main-audio').play();
      
      init();
    })
  }
})