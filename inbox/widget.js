/* Bunyan Inbox widget — drop one line on any site:
   <script src="https://islamnasf.github.io/inbox/widget.js" async></script> */
(function () {
  var BASE = 'https://islamnasf.github.io/inbox/';
  if (window.__bunyanInbox) return; window.__bunyanInbox = 1;
  var wrap = document.createElement('div');
  wrap.setAttribute('dir', 'rtl');
  wrap.style.cssText = 'position:fixed;z-index:2147483000;right:20px;bottom:20px;font-family:Cairo,system-ui,sans-serif';
  var frame = document.createElement('iframe');
  frame.src = BASE + '#/embed';
  frame.title = 'Bunyan Inbox chat';
  frame.style.cssText = 'width:376px;height:560px;max-width:calc(100vw - 24px);max-height:calc(100vh - 100px);border:0;border-radius:18px;box-shadow:0 30px 70px -25px rgba(0,0,0,.7);display:none;background:#0B0F14';
  var btn = document.createElement('button');
  btn.setAttribute('aria-label', 'Chat');
  btn.style.cssText = 'width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;background:linear-gradient(135deg,#F5E2AE,#D9B45A 45%,#B8912F);box-shadow:0 16px 40px -12px rgba(217,180,90,.85);margin-inline-start:auto;margin-top:10px';
  btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1305" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h5l2 3h4l2-3h5"/><path d="M5 5h14l2 7v7H3v-7l2-7Z"/></svg>';
  btn.onclick = function () {
    var open = frame.style.display === 'block';
    frame.style.display = open ? 'none' : 'block';
  };
  wrap.appendChild(frame); wrap.appendChild(btn);
  document.body.appendChild(wrap);
})();
