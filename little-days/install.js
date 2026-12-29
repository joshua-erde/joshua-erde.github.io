const installButton=document.createElement('button');
installButton.textContent='Install Little Days';
installButton.style.cssText='margin:12px auto 0;background:#514bcb;color:white;padding:0 20px;font-size:1rem';
window.addEventListener('beforeinstallprompt',event=>{
 if(matchMedia('(display-mode: standalone)').matches)return;
 event.preventDefault();
 document.body.prepend(installButton);
 installButton.onclick=async()=>{
  installButton.remove();
  await event.prompt();
 };
});
window.addEventListener('appinstalled',()=>installButton.remove());
