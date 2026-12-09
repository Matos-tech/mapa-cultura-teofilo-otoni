(() => {
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const css = document.createElement('style');
  css.textContent = '.pwa-install-button{position:fixed;z-index:1000;right:18px;bottom:calc(18px + env(safe-area-inset-bottom));border:1px solid #d7c5ae;border-radius:999px;padding:12px 17px;background:#20392f;color:#fffaf4;box-shadow:0 8px 28px #1c211d35;font:600 12px/1.2 sans-serif;cursor:pointer}.pwa-install-button[hidden],.pwa-notice[hidden]{display:none}.pwa-notice{position:fixed;z-index:1001;left:50%;bottom:calc(76px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(92vw,440px);padding:14px 18px;border:1px solid #d7c5ae;background:#fffaf4;color:#20392f;box-shadow:0 8px 28px #1c211d35;font:12px/1.6 sans-serif;text-align:center}@media(max-width:700px){.pwa-install-button{right:12px;bottom:calc(12px + env(safe-area-inset-bottom));font-size:11px;padding:11px 14px}}';
  document.head.append(css);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
  let promptEvent = null;
  const button = document.createElement('button'); button.type = 'button'; button.className = 'pwa-install-button'; button.textContent = 'Instalar aplicativo'; button.setAttribute('aria-label','Instalar Mapa Cultura neste aparelho'); button.hidden = standalone; document.body.append(button);
  const say = text => { let n = document.querySelector('.pwa-notice'); if (!n) { n=document.createElement('div'); n.className='pwa-notice'; n.setAttribute('role','status'); document.body.append(n); } n.textContent=text; n.hidden=false; clearTimeout(say.timer); say.timer=setTimeout(()=>n.hidden=true,6500); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEvent=e; button.hidden=standalone; });
  addEventListener('appinstalled', () => { promptEvent=null; button.hidden=true; say('Mapa Cultura foi instalado neste aparelho.'); });
  button.addEventListener('click', async () => { if(promptEvent) { promptEvent.prompt(); await promptEvent.userChoice; promptEvent=null; button.hidden=true; return; } say(/iphone|ipad|ipod/i.test(navigator.userAgent) ? 'No Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”.' : 'No menu do navegador, escolha “Instalar app” ou “Adicionar à tela inicial”.'); });
})();
