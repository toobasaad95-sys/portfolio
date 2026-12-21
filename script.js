document.querySelectorAll('a[target="_blank"]').forEach((link)=>{link.addEventListener('click',()=>{link.setAttribute('aria-label',`${link.textContent.trim()} (opens in a new tab)`);});});
