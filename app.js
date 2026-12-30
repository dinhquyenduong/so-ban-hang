const root=document.documentElement;
try { root.lang=localStorage.getItem('lang')||'vi'; const theme=localStorage.getItem('theme'); if(theme)root.dataset.theme=theme; } catch(e) {}
document.querySelector('button').onclick=()=>{root.lang=root.lang==='vi'?'en':'vi';try{localStorage.setItem('lang',root.lang)}catch(e){}};
document.querySelector('.themebtn').onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
