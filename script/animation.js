export const init = ()=>{
  const pip1 = document.querySelector('#app .pip1');
  const pip2 = document.querySelector('#app .pip2');
  const pip3 = document.querySelector('#app .pip3');
  pip1.style.transform = 'translate(-50%,-50%)';
  
  pip1.querySelector('.img').style.transform = 'translate(0)';
  
  first(pip2,pip3);
  setTimeout(() =>{
    hidePips(pip2,pip3);
  },4700)
  
  setTimeout(() =>{
    pip1.style.display = 'none';
    pip2.style.display = 'none';
    pip3.style.display = 'none';
    
    document.querySelector('#app').style.background = 'var(--color3)';
    document.querySelector('#app .code').style.display = 'block';
  },5200)
  
  setTimeout(()=>{
    document.querySelector('#app .pip4').classList.add('in');
  },6000)
  
  setTimeout(()=>{
    document.querySelector('#app .lang-pics').style.display = 'flex';
    document.querySelectorAll('.lang-pic').forEach((pic)=>pic.classList.add('opacity'))
  },8500)
  
  setTimeout(()=>{
    document.querySelector('#app .pip4').classList.add('full');
    document.querySelector('#app .code').style.color = 'transparent';
    document.querySelector('#app .last').style.color = 'var(--color1)';
  },12000)
  
  pip1.classList.add('scale');
}

const first = (pip2,pip3) =>{
  pip2.classList.add('in');
  pip3.classList.add('in');
  pip2.querySelector('.img').style.transform = 'translate(0)';
  pip3.querySelector('.img').style.transform = 'translate(0)';
}

const hidePips = (pip2,pip3)=>{
  pip2.classList.add('out');
  pip3.classList.add('out');
}