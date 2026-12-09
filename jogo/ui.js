/* Terras da Coroa · interface nova (executa antes do jogo) */
(()=>{
'use strict';
document.body.classList.add('ui2');
const SPRITE=`
<svg id="ui-icons" aria-hidden="true" focusable="false">
<defs><linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf1c9"/><stop offset=".5" stop-color="#e8c47c"/><stop offset="1" stop-color="#a97a33"/></linearGradient></defs>
<symbol id="i-crest" viewBox="0 0 48 56"><path d="M24 3l18 6v14c0 13-7.6 22.6-18 29C13.6 45.6 6 36 6 23V9z" fill="#12251d" stroke="url(#g-gold)" stroke-width="2"/><path d="M24 8l13 4.4V23c0 10-5.6 17.8-13 23.4C16.6 40.8 11 33 11 23V12.4z" fill="none" stroke="#e8c47c" stroke-opacity=".4" stroke-width="1"/><path d="M14.5 18.5l5 4.5 4.5-8 4.5 8 5-4.5-2.2 12.5H16.7z" fill="url(#g-gold)"/><circle cx="14.5" cy="16.5" r="1.7" fill="url(#g-gold)"/><circle cx="24" cy="12" r="1.9" fill="url(#g-gold)"/><circle cx="33.5" cy="16.5" r="1.7" fill="url(#g-gold)"/><path d="M18.5 35.5h11" stroke="#f4dfa6" stroke-width="2.2" stroke-linecap="round" opacity=".85"/></symbol>
<symbol id="i-crown" viewBox="0 0 24 24"><path d="M3 8.4l4.7 3.1L12 4.6l4.3 6.9L21 8.4l-1.8 10.2H4.8z" fill="#e8c47c"/><path d="M4.8 15.6h14.4l.5 3H4.3z" fill="#b98a2f"/><path d="M4.8 15.6h14.4l.2 1.2H4.6z" fill="#f6e3ae"/><circle cx="12" cy="12" r="1.1" fill="#b5564a"/><circle cx="6.2" cy="10.4" r=".8" fill="#f6e3ae"/><circle cx="17.8" cy="10.4" r=".8" fill="#f6e3ae"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><rect x="3.5" y="5.2" width="17" height="3.4" rx="1.7" fill="#e8c47c"/><rect x="3.5" y="10.3" width="17" height="3.4" rx="1.7" fill="#f6e3ae"/><rect x="3.5" y="15.4" width="11.5" height="3.4" rx="1.7" fill="#c9a35e"/></symbol>
<symbol id="i-map" viewBox="0 0 24 24"><path d="M9 4.5L3.5 6.5v13L9 17.5l6 2 5.5-2v-13l-5.5 2z" fill="#d9c49a"/><path d="M9 4.5v13l6 2v-13z" fill="#b8a273"/><path d="M15 6.5v13l5.5-2v-13z" fill="#c9b184"/><path d="M5.2 8.6l2.3-.8M5.2 11.2l2.3-.8M5.2 13.8l2.3-.8" stroke="#8a6d2f" stroke-width=".8" stroke-linecap="round"/><circle cx="15" cy="10.2" r="1.3" fill="#b5564a"/><path d="M15 11.3v2.2" stroke="#b5564a" stroke-width=".8"/></symbol>
<symbol id="i-sprout" viewBox="0 0 24 24"><path d="M11.2 21.2v-7.6h1.6v7.6z" fill="#6b8f4a"/><path d="M12 13.4C7.8 13.4 5.7 11.3 5.7 7.1c4.2 0 6.3 2.1 6.3 6.3z" fill="#7fa05a"/><path d="M12 10.6c0-3.8 2.1-5.9 6.3-5.9 0 4.2-2.1 6.3-6.3 5.9z" fill="#a8c47c"/><ellipse cx="12" cy="21" rx="4" ry="1.1" fill="#3d5230" opacity=".5"/></symbol>
<symbol id="i-wood" viewBox="0 0 24 24"><rect x="3" y="12.4" width="14" height="5.6" rx="2.8" fill="#8a5a2e"/><ellipse cx="17" cy="15.2" rx="2.5" ry="2.8" fill="#d9a86c"/><ellipse cx="17" cy="15.2" rx="1.1" ry="1.4" fill="#a9713a"/><rect x="7" y="6.8" width="14" height="5.6" rx="2.8" fill="#b07a42"/><ellipse cx="7" cy="9.6" rx="2.5" ry="2.8" fill="#e5b97e"/><ellipse cx="7" cy="9.6" rx="1.1" ry="1.4" fill="#b07a42"/></symbol>
<symbol id="i-stone" viewBox="0 0 24 24"><path d="M4.8 19l-1.4-5.2 5.4-6 6.6 1 4.6 5.2-1.8 5z" fill="#8d97a3"/><path d="M8.8 7.8l3.4 6 7.2-1" fill="none" stroke="#5f6a76" stroke-width="1"/><path d="M4.8 19l-1.4-5.2 5.4-6 2.4 5z" fill="#b7c0ca" opacity=".75"/><ellipse cx="12.4" cy="19.6" rx="7.2" ry="1.1" fill="#2e352f" opacity=".4"/></symbol>
<symbol id="i-wheat" viewBox="0 0 24 24"><path d="M12 22V6.6" stroke="#8a6d2f" stroke-width="1.5"/><path d="M12 10.4c2.4 0 3.8-1.2 4.8-3.6-2.5 0-3.9 1.2-4.8 3.6z" fill="#e6c56a"/><path d="M12 10.4c-2.4 0-3.8-1.2-4.8-3.6 2.5 0 3.9 1.2 4.8 3.6z" fill="#f0d98a"/><path d="M12 14.2c2.4 0 3.8-1.2 4.8-3.6-2.5 0-3.9 1.2-4.8 3.6z" fill="#e6c56a"/><path d="M12 14.2c-2.4 0-3.8-1.2-4.8-3.6 2.5 0 3.9 1.2 4.8 3.6z" fill="#f0d98a"/><path d="M12 18c2.4 0 3.8-1.2 4.8-3.6-2.5 0-3.9 1.2-4.8 3.6z" fill="#e6c56a"/><path d="M12 18c-2.4 0-3.8-1.2-4.8-3.6 2.5 0 3.9 1.2 4.8 3.6z" fill="#f0d98a"/></symbol>
<symbol id="i-iron" viewBox="0 0 24 24"><path d="M6 10h12l3.2 7.4H2.8z" fill="#8fa6bd"/><path d="M6 10h12l1 2.4H5z" fill="#c3d3e2"/><path d="M2.8 17.4h18.4l-.6 1.8H3.4z" fill="#5c6f85"/><path d="M9.4 12.6h5.2" stroke="#e8f0f7" stroke-width=".8" stroke-linecap="round"/></symbol>
<symbol id="i-gold" viewBox="0 0 24 24"><ellipse cx="12" cy="17" rx="7" ry="2.8" fill="#b98a2f"/><ellipse cx="12" cy="16.5" rx="7" ry="2.8" fill="#e8c47c"/><ellipse cx="12" cy="12.8" rx="7" ry="2.8" fill="#b98a2f"/><ellipse cx="12" cy="12.3" rx="7" ry="2.8" fill="#f0cd7a"/><ellipse cx="12" cy="8.6" rx="7" ry="2.8" fill="#b98a2f"/><ellipse cx="12" cy="8.1" rx="7" ry="2.8" fill="#f6e3ae"/><path d="M12 6.7v2.8M12 10.9v2.8M12 15.1v2.8" stroke="#b98a2f" stroke-width=".9"/></symbol>
<symbol id="i-people" viewBox="0 0 24 24"><circle cx="8.8" cy="7.4" r="2.9" fill="#e8c47c"/><path d="M3.2 19.6c.3-3.9 2.6-6 5.6-6s5.3 2.1 5.6 6z" fill="#c9a35e"/><circle cx="17" cy="8.8" r="2.2" fill="#f2e3c0"/><path d="M14.9 14.2c3.2-.4 5.4 1.4 5.7 4.7h-5.2" fill="#e0d3b2"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20.4C8 17.6 3.6 14.1 3.6 9.5 3.6 6.6 5.8 4.8 8.3 4.8c1.5 0 2.9.7 3.7 2 .8-1.3 2.2-2 3.7-2 2.5 0 4.7 1.8 4.7 4.7 0 4.6-4.4 8.1-8.4 10.9z" fill="#d9574a"/><path d="M7.2 7.1c1.1-.6 2.2-.2 2.8.8" stroke="#f08a78" stroke-width="1.1" stroke-linecap="round" fill="none"/></symbol>
<symbol id="i-bowl" viewBox="0 0 24 24"><path d="M3.6 11.4h16.8c0 5.4-3.8 8.6-8.4 8.6s-8.4-3.2-8.4-8.6z" fill="#b07a42"/><path d="M5.2 11.4h13.6c0 4.2-3 6.7-6.8 6.7s-6.8-2.5-6.8-6.7z" fill="#d9a86c"/><path d="M8.4 8.6c-1-1.3-.2-2.7 1-3.3M12.8 7.8c-1.1-1.5-.2-3.1 1.2-3.8M16.6 8.8c-.8-1-.2-2.1.7-2.6" stroke="#cfc3a7" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".75"/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.4" fill="#f0cd7a"/><circle cx="10.6" cy="10.6" r="1.5" fill="#f9e8b0" opacity=".8"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M18.7 5.3l-1.9 1.9M7.2 16.8l-1.9 1.9" stroke="#e8c47c" stroke-width="1.8" stroke-linecap="round"/></symbol>
<symbol id="i-leaf" viewBox="0 0 24 24"><path d="M20 4.5C12.5 4.5 5 8.6 5 15.2c0 2.6 1.7 4.3 4.1 4.3 6.5 0 10.9-7.2 10.9-15z" fill="#7fa05a"/><path d="M8.2 17.5c1.4-3.4 3.7-6 7.2-7.8" stroke="#a8c47c" stroke-width="1" fill="none"/><path d="M4.5 21c1.5-6 5.2-9.7 10.5-12" stroke="#4c6b38" stroke-width="1.4" stroke-linecap="round" fill="none"/></symbol>
<symbol id="i-snow" viewBox="0 0 24 24"><path d="M12 2.8v18.4M4 7.4l16 9.2M20 7.4L4 16.6" stroke="#bcd6e8" stroke-width="1.7" stroke-linecap="round"/><path d="M9.5 4.2L12 6.7l2.5-2.5M9.5 19.8L12 17.3l2.5 2.5M5.2 9.7l3.4-.9-.9-3.4M18.8 14.3l-3.4.9.9 3.4M18.8 9.7l-3.4-.9.9-3.4M5.2 14.3l3.4.9-.9 3.4" stroke="#bcd6e8" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="12" cy="12" r="1.5" fill="#e6f1f8"/></symbol>
<symbol id="i-hammer" viewBox="0 0 24 24"><path d="M13.9 3.4l6.7 6.7-3.1 3.1-6.7-6.7z" fill="#8d97a3"/><path d="M13.9 3.4l2.4 2.4-4.5 4.5-2.4-2.4z" fill="#b7c0ca"/><path d="M11.7 7.3L3.4 15.6l3.1 3.1 8.3-8.3z" fill="#8a5a2e"/><path d="M4.2 20.5l2.3-2.3" stroke="#d9a86c" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5.2c2.9-.9 5.5-.6 8 1.1 2.5-1.7 5.1-2 8-1.1v13.9c-2.9-.9-5.5-.6-8 1.1-2.5-1.7-5.1-2-8-1.1z" fill="#8a5a2e"/><path d="M5.4 6.7c2.2-.5 4.3-.1 6.6 1.3 2.3-1.4 4.4-1.8 6.6-1.3v10.9c-2.2-.5-4.3-.1-6.6 1.3-2.3-1.4-4.4-1.8-6.6-1.3z" fill="#f2e3c0"/><path d="M12 8v10.9" stroke="#b8a273" stroke-width="1"/><path d="M6.8 9.3c1.4-.2 2.7 0 4 .6M6.8 11.6c1.4-.2 2.7 0 4 .6M13.2 9.9c1.3-.6 2.6-.8 4-.6M13.2 12.2c1.3-.6 2.6-.8 4-.6" stroke="#a08d6f" stroke-width=".7" stroke-linecap="round"/></symbol>
<symbol id="i-cart" viewBox="0 0 24 24"><circle cx="7" cy="18.3" r="1.9" fill="#5f4a30"/><circle cx="17" cy="18.3" r="1.9" fill="#5f4a30"/><circle cx="7" cy="18.3" r=".8" fill="#c9a35e"/><circle cx="17" cy="18.3" r=".8" fill="#c9a35e"/><path d="M3 4.6h2.4l2 9.4h9.6l2.3-6.3H6.2" fill="none" stroke="#b07a42" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 9.4h8.4l-1.3 3.6H10z" fill="#d9a86c" opacity=".9"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8l7.4 3v5.7c0 5-3.1 8.4-7.4 10.4-4.3-2-7.4-5.4-7.4-10.4V5.8z" fill="#c9a35e"/><path d="M12 5.4l4.8 2v4.1c0 3.2-1.9 5.4-4.8 6.9-2.9-1.5-4.8-3.7-4.8-6.9V7.4z" fill="#1e3527"/><path d="M12 8v6.2" stroke="#e8c47c" stroke-width="1.6"/></symbol>
<symbol id="i-ship" viewBox="0 0 24 24"><path d="M4 13.5h16l-2 5.3H6z" fill="#8a5a2e"/><path d="M12 13.5V4.8l5 4-5 1.7" fill="#f2e3c0"/><path d="M12 13.5V6.2l-3.6 3z" fill="#d9c49a"/><path d="M8.5 18.8L7.5 21M15.5 18.8l1 2.2" stroke="#4d6b73" stroke-width="1.2" stroke-linecap="round" opacity=".6"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M8 4.8l11 7.2L8 19.2z"/></symbol>
<symbol id="i-save" viewBox="0 0 24 24"><path d="M12 3.5v10.6" stroke="#e8c47c" stroke-width="1.9" stroke-linecap="round"/><path d="M7.6 10.1L12 14.5l4.4-4.4" fill="none" stroke="#e8c47c" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 15.5v3.5h15v-3.5" fill="none" stroke="#c9a35e" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-settings" viewBox="0 0 24 24"><path d="M4.5 7h15M4.5 12h15M4.5 17h15" stroke="#c9a35e" stroke-width="1.7" stroke-linecap="round"/><circle cx="9" cy="7" r="2.4" fill="#e8c47c" stroke="#0b1712" stroke-width="1"/><circle cx="15.5" cy="12" r="2.4" fill="#e8c47c" stroke="#0b1712" stroke-width="1"/><circle cx="7.5" cy="17" r="2.4" fill="#e8c47c" stroke="#0b1712" stroke-width="1"/></symbol>
<symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.7" fill="#c9a35e"/><circle cx="12" cy="12" r="8.7" fill="none" stroke="#f2e3c0" stroke-opacity=".35" stroke-width="1"/><path d="M9.4 9.4c.2-1.6 1.3-2.5 2.8-2.5 1.6 0 2.7 1 2.7 2.4 0 1.2-.7 1.8-1.7 2.5-.9.6-1.3 1.1-1.3 2.1" fill="none" stroke="#1e2b20" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="16.9" r="1.1" fill="#1e2b20"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="#c9a35e"/><path d="M8.2 10.5V8a3.8 3.8 0 017.6 0v2.5" fill="none" stroke="#b7c0ca" stroke-width="1.9"/><circle cx="12" cy="15" r="1.4" fill="#3d3018"/><rect x="11.4" y="15.6" width="1.2" height="2.4" rx=".6" fill="#3d3018"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
<symbol id="i-house" viewBox="0 0 24 24"><path d="M12 3.6l8.6 7.4h-2.4V20H5.8V11H3.4z" fill="#b5564a"/><rect x="7.4" y="11.4" width="9.2" height="8.6" fill="#f2e3c0"/><rect x="10" y="14.6" width="4" height="5.4" fill="#8a5a2e"/><rect x="8.2" y="12.4" width="2.2" height="2.2" fill="#8a6d2f" opacity=".5"/><rect x="13.6" y="12.4" width="2.2" height="2.2" fill="#8a6d2f" opacity=".5"/></symbol>
<symbol id="i-barn" viewBox="0 0 24 24"><path d="M4 20V9.5L12 4l8 5.5V20z" fill="#b5564a"/><path d="M8 20v-5h8v5" fill="#7c3c30"/><path d="M4 12h16" stroke="#8e3b2e" stroke-width="1.2"/><path d="M4 20V9.5L12 4l8 5.5V20" fill="none" stroke="#7c3c30" stroke-width="1"/><path d="M9.4 6.8L12 4.9l2.6 1.9" fill="none" stroke="#f2e3c0" stroke-width=".8" opacity=".5"/></symbol>
<symbol id="i-castle" viewBox="0 0 24 24"><path d="M4 20V8h3v3h2V8h3v3h4V8h3v3h2V8h1v12z" fill="#8d97a3"/><path d="M4 8h3v3h2V8h3v3h4V8h3v3h2V8h1v3H4z" fill="#b7c0ca"/><path d="M9.6 20v-4.4a2.4 2.4 0 014.8 0V20" fill="#3d3a2e"/><path d="M15 8V4.5" stroke="#5f6a76" stroke-width="1"/><path d="M15 4.8l3.4.8-3.4 1.4z" fill="#b5564a"/></symbol>
<symbol id="i-scroll" viewBox="0 0 24 24"><path d="M6.6 4h10.8a2 2 0 012 2v12.4H8.6a2 2 0 01-2-2z" fill="#f2e3c0"/><path d="M6.6 4a2 2 0 00-2 2v1.6h2M18.4 18.4a2 2 0 002-2V15h-2" fill="#d9c49a"/><path d="M9.4 8h6.8M9.4 11.4h6.8M9.4 14.8h4.2" stroke="#8a6d2f" stroke-width=".9" stroke-linecap="round"/><ellipse cx="8.4" cy="19.7" rx="6.2" ry="1.1" fill="#000" opacity=".18"/></symbol>
<symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="#f0cd7a"/><path d="M18.5 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" fill="#e8c47c" opacity=".8"/></symbol>
<symbol id="i-pause" viewBox="0 0 24 24"><rect x="7.5" y="5" width="3.4" height="14" rx="1.2" fill="currentColor"/><rect x="13.1" y="5" width="3.4" height="14" rx="1.2" fill="currentColor"/></symbol>
<symbol id="i-sword" viewBox="0 0 24 24"><path d="M14.5 4H20v5.5L10.5 19l-2.2-2.2z" fill="#b7c0ca"/><path d="M14.5 4H20v5.5l-2 2L12.5 6z" fill="#e3ebf2"/><path d="M5 13.5L10.5 19" stroke="#c9a35e" stroke-width="2"/><path d="M8.3 16.7l-3.2 3.2M6.3 14.7l-2.2 2.2" stroke="#8a5a2e" stroke-width="1.8" stroke-linecap="round"/></symbol>
<symbol id="i-arrowUp" viewBox="0 0 24 24"><path d="M12 20V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-arrowLeft" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-chevR" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</svg>`;
document.body.insertAdjacentHTML('afterbegin',SPRITE);
const svg=(id,cls='ic')=>`<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
window.uiIcon=svg;
const header=document.querySelector('header');
if(header){
  header.innerHTML=`
    <div class="crest" aria-hidden="true"><svg viewBox="0 0 48 56"><use href="#i-crest"/></svg></div>
    <div class="headBody">
      <div class="headTop">
        <h1>Terras <i>da</i> Coroa</h1>
        <nav id="realmNav" aria-label="Controles do reino">
          <button id="mainMenu" class="navbtn" title="Menu" aria-label="Abrir menu">${svg('menu')}<span>Menu</span></button>
          <button id="territoryBtn" class="navbtn" aria-pressed="false" title="Ver território" aria-label="Ver território">${svg('map')}<span>Território</span></button>
          <button id="growthBtn" class="navbtn" title="Desenvolvimento do reino" aria-label="Desenvolvimento do reino">${svg('sprout')}<span>Desenvolvimento</span></button>
          <button id="rivalsBtn" class="navbtn" title="Rivais e diplomacia" aria-label="Rivais e diplomacia">${svg('shield')}<span>Rivais</span></button>
        </nav>
      </div>
      <div id="resources" class="chips" aria-label="Recursos"></div>
      <div id="vitals" class="chips vitals" aria-label="Estado do reino"></div>
      <div id="stock" class="sr-only"></div>
      <div id="status" class="sr-only"></div>
    </div>`;
  header.setAttribute('aria-label','Painel do reino');
}

/* Renderiza os chips do topo. Chamado pelo jogo a cada ciclo. */
window.renderHUD=function(){
  const res=document.getElementById('resources'),vit=document.getElementById('vitals');
  if(!res||!vit)return;
  const has=typeof sites!=='undefined'&&sites.length>0;
  res.hidden=!has;vit.hidden=!has;
  if(!has){res.innerHTML='';vit.innerHTML='';return}
  const map={wood:'wood',rock:'stone',food:'wheat',iron:'iron',gold:'gold'};
  res.innerHTML=['wood','rock','food','iron','gold'].map(k=>{
    const cap=capacity(k),pct=Math.min(100,goods[k]/Math.max(1,cap)*100);
    return `<span class="chip res ${k} hasbar${goods[k]>=cap?' full':''}" title="${resourceName[k]}: ${goods[k]} de ${cap}">${svg(map[k])}<b>${goods[k]}</b><small>/${cap}</small><i class="bar" style="--p:${pct}%"></i></span>`;
  }).join('');
  const eat=Math.max(1,rations());
  const meals=Math.floor(goods.food/eat);
  const ap=Math.round(realm.approval),apCls=ap>=60?'good':ap>=30?'warn':'bad';
  const seasonIcon=['leaf','sun','wheat','snow'][realm.season];
  const seasonPct=Math.round(realm.seasonTick/SEASON_TICKS*100);
  vit.innerHTML=`
    <span class="chip season hasbar" title="Estação do ano · ${seasons[realm.season][0]}">${svg(seasonIcon)}<b>${seasons[realm.season][0]}</b><i class="bar" style="--p:${seasonPct}%"></i></span>
    <span class="chip" title="Famílias alojadas">${svg('people')}<b>${families}</b><small>/${beds()}</small></span>
    <span class="chip ${apCls}" title="Aprovação do povo: ${ap}%">${svg('heart')}<b>${ap}%</b></span>
    <span class="chip ${meals<=1?'bad':meals<=3?'warn':'good'}" title="Refeições estimadas">${svg('bowl')}<b>≈${meals}</b></span>${realm.crowned?`<span class="chip gold" title="Imposto periódico do castelo central">${svg('crown')}<b>+${taxYield().gold}</b><small>ouro</small></span>`:''}`;
};

/* mantém o zoom flutuando acima do painel no celular */
const panelEl=document.getElementById('panel');
if(panelEl&&window.ResizeObserver){
  const sync=()=>document.documentElement.style.setProperty('--panel-h',panelEl.offsetHeight+'px');
  new ResizeObserver(sync).observe(panelEl);sync();
}

/* ---- tela inicial: cena + estrutura ---- */
const welcome=document.getElementById('welcome');
if(welcome){
  welcome.innerHTML=`
  <svg class="scene" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="w-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061310"/><stop offset=".38" stop-color="#0d241c"/><stop offset=".64" stop-color="#2c4c3a"/><stop offset=".82" stop-color="#9a6f45"/><stop offset=".93" stop-color="#d99f62"/><stop offset="1" stop-color="#efc17f"/></linearGradient>
      <radialGradient id="w-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe4a6" stop-opacity=".95"/><stop offset=".3" stop-color="#f6bd78" stop-opacity=".5"/><stop offset="1" stop-color="#f6bd78" stop-opacity="0"/></radialGradient>
      <linearGradient id="w-ridge1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#33543f"/><stop offset="1" stop-color="#19362a"/></linearGradient>
      <linearGradient id="w-ridge2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3d2c"/><stop offset="1" stop-color="#10261c"/></linearGradient>
      <linearGradient id="w-fore" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1a12"/><stop offset="1" stop-color="#050e0a"/></linearGradient>
      <linearGradient id="w-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0c8" stop-opacity="0"/><stop offset=".5" stop-color="#cfe0c8" stop-opacity=".16"/><stop offset="1" stop-color="#cfe0c8" stop-opacity="0"/></linearGradient>
      <linearGradient id="w-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a3"/><stop offset="1" stop-color="#e0a35a"/></linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#w-sky)"/>
    <g fill="#f4e3b6" opacity=".5"><circle cx="180" cy="110" r="1.4"/><circle cx="310" cy="70" r="1"/><circle cx="470" cy="140" r="1.2"/><circle cx="640" cy="60" r=".9"/><circle cx="880" cy="100" r="1.1"/><circle cx="1040" cy="150" r="1.4"/><circle cx="1120" cy="70" r="1"/><circle cx="80" cy="200" r="1"/><circle cx="560" cy="210" r=".8"/><circle cx="980" cy="210" r="1"/></g>
    <circle cx="860" cy="500" r="270" fill="url(#w-sun)"/>
    <circle cx="860" cy="498" r="56" fill="#ffdda0" opacity=".92"/>
    <path d="M0 530 L140 430 260 500 390 390 520 500 610 460 760 540 900 470 1050 540 1200 460 1200 800 0 800Z" fill="url(#w-ridge1)" opacity=".5"/>
    <path d="M0 590 L120 520 230 570 360 480 500 570 600 520 760 600 880 530 1020 600 1150 540 1200 560 1200 800 0 800Z" fill="url(#w-ridge2)"/>
    <path d="M610 660 Q820 575 1060 625 L1060 700 610 700Z" fill="#122a1e"/>
    <g class="castle"><g fill="#0a1a12" stroke="#d9b66a" stroke-opacity=".16" stroke-width="1.5">
      <rect x="700" y="430" width="270" height="190"/>
      <rect x="672" y="380" width="62" height="240"/>
      <rect x="936" y="360" width="62" height="260"/>
      <rect x="782" y="330" width="76" height="290"/>
    </g>
    <g fill="#0a1a12"><rect x="706" y="414" width="16" height="18"/><rect x="740" y="414" width="16" height="18"/><rect x="774" y="414" width="16" height="18"/><rect x="808" y="414" width="16" height="18"/><rect x="842" y="414" width="16" height="18"/><rect x="876" y="414" width="16" height="18"/><rect x="910" y="414" width="16" height="18"/><rect x="944" y="414" width="16" height="18"/></g>
    <path d="M664 380l39-70 39 70z" fill="#0d2117"/><path d="M928 360l39-70 39 70z" fill="#0d2117"/><path d="M774 330l46-78 46 78z" fill="#0d2117"/>
    <path d="M703 310V246" stroke="#0a1a12" stroke-width="3"/><path d="M704 248l48 10-48 19z" fill="#a94b3f"/>
    <path d="M967 290V232" stroke="#0a1a12" stroke-width="3"/><path d="M968 234l44 9-44 17z" fill="#7c8f5a"/>
    <path d="M812 620v-58a24 24 0 0148 0v58z" fill="#050e0a"/>
    <path d="M818 620v-54a18 18 0 0136 0v54z" fill="#d99f62" opacity=".14"/>
    <g stroke="#050e0a" stroke-width="3"><path d="M820 566v54M834 560v60M848 566v54"/></g>
    <g fill="url(#w-win)"><rect x="730" y="472" width="10" height="16" rx="5"/><rect x="760" y="500" width="10" height="16" rx="5"/><rect x="892" y="486" width="10" height="16" rx="5"/><rect x="930" y="520" width="10" height="16" rx="5"/><rect x="686" y="430" width="9" height="15" rx="4.5"/><rect x="950" y="408" width="9" height="15" rx="4.5"/><rect x="800" y="380" width="10" height="16" rx="5"/><rect x="828" y="368" width="10" height="16" rx="5"/></g></g>
    <rect y="580" width="1200" height="150" fill="url(#w-mist)"/>
    <path d="M0 800V700l40-120 40 120h30l30-90 30 90h30l40-130 40 130h40l30-90 30 90h30l40-120 40 120h30l30-90 30 90h40l40-130 40 130h40l30-90 30 90h30l40-120 40 120h30l30-90 30 90h40l40-130 40 130h40l30-90 30 90V800z" fill="url(#w-fore)"/>
    <g fill="#06110c">
      <path d="M80 800l36-116h-24l43-92h-20l41-100 41 100h-20l43 92h-24l36 116z"/>
      <path d="M170 800l28-88h-18l33-70h-15l31-76 31 76h-15l33 70h-18l28 88z" opacity=".9"/>
      <path d="M1028 800l32-100h-21l38-80h-18l36-86 36 86h-18l38 80h-21l32 100z"/>
      <path d="M1120 800l26-80h-17l31-64h-14l29-70 29 70h-14l31 64h-17l26 80z" opacity=".85"/>
    </g>
    <g class="fireflies" fill="#ffd98e"><circle cx="620" cy="610" r="2"/><circle cx="660" cy="650" r="1.4"/><circle cx="720" cy="600" r="1.7"/><circle cx="920" cy="640" r="1.5"/><circle cx="980" cy="600" r="2"/><circle cx="1050" cy="650" r="1.4"/><circle cx="380" cy="640" r="1.6"/><circle cx="440" cy="600" r="1.2"/></g>
  </svg>
  <article id="menuArticle"></article>`;
  const article=document.getElementById('menuArticle');
  article.insertAdjacentHTML('beforeend', `
  <div id="home">
    <div class="emblem" aria-hidden="true"><svg viewBox="0 0 48 56"><use href="#i-crest"/></svg></div>
    <p class="eyebrow">Um reino nasce de uma clareira</p>
    <h2>Terras <i>da</i> Coroa</h2>
    <div class="rule"></div>
    <p class="tagline">Construa sua aldeia, alimente seu povo e conquiste o vale — um ciclo de cada vez.</p>
    <div class="menu">
      <button id="play" class="primary">
        <span class="medal">${svg('play')}</span>
        <span><b id="playLabel">Entrar no mapa</b><small id="playHint">Escolha uma clareira e funde seu reino</small></span>
        ${svg('chevR','ic chev')}
      </button>
      <div class="menuGrid">
        <button id="newRealm" class="menuCard">${svg('hammer')}<span><b>Criar mundo</b><small>Nova partida</small></span></button>
        <button id="worldLibrary" class="menuCard">${svg('scroll')}<span><b>Carregar mundo</b><small>Seus reinos salvos</small></span></button>
        <button id="settings" class="menuCard">${svg('settings')}<span><b>Configurações</b><small>Conforto e acesso</small></span></button>
        <button id="guide" class="menuCard">${svg('help')}<span><b>Como jogar</b><small>Guia do senhor</small></span></button>
      </div>
    </div>
    <p class="foot">Toque para jogar · salva sozinho neste navegador</p>
  </div>`);
  article.insertAdjacentHTML('beforeend', `
  <div id="worlds" hidden>
    <div id="listWorlds">
      <div class="sheetHead">${svg('scroll')}<h2>Mundos salvos</h2></div>
      <div id="slots"></div>
      <div class="fileRow">
        <button id="saveFile">${svg('save')} Baixar save</button>
        <button id="loadFileBtn">${svg('scroll')} Carregar arquivo</button>
      </div>
      <input id="loadFile" type="file" accept=".json,application/json" hidden>
    </div>
    <div id="createWorld" hidden>
      <div class="sheetHead">${svg('hammer')}<h2>Fundar um mundo</h2></div>
      <label>Nome do reino<input id="worldName" maxlength="32" placeholder="Vale das Marés"></label>
      <label>Semente do mapa <small>(opcional)</small><input id="worldSeed" inputmode="numeric" placeholder="Aleatória"></label>
      <fieldset class="diffPick" id="diffPick">
        <legend>Dificuldade do mundo</legend>
        <label class="diffOpt"><input type="radio" name="difficulty" value="pacifico"><span><b>Pacífico</b><small>1 rival fraco · aprenda sem pressa</small></span></label>
        <label class="diffOpt"><input type="radio" name="difficulty" value="normal" checked><span><b>Senhor da guerra</b><small>2 rivais · disputa equilibrada</small></span></label>
        <label class="diffOpt"><input type="radio" name="difficulty" value="dificil"><span><b>Conquistador</b><small>3 rivais agressivos</small></span></label>
        <label class="diffOpt"><input type="radio" name="difficulty" value="lendario"><span><b>Lenda</b><small>3 rivais ferozes e rápidos</small></span></label>
      </fieldset>
      <fieldset class="diffPick sizePick" id="sizePick">
        <legend>Tamanho do mapa</legend>
        <label class="diffOpt sizeOpt"><input type="radio" name="mapSize" value="pequeno"><span><b>Pequeno</b><small>480×320 · partidas rápidas</small></span><i class="mapThumb" data-size="pequeno" aria-hidden="true"></i></label>
        <label class="diffOpt sizeOpt"><input type="radio" name="mapSize" value="medio" checked><span><b>Médio</b><small>720×480 · o vale clássico</small></span><i class="mapThumb" data-size="medio" aria-hidden="true"></i></label>
        <label class="diffOpt sizeOpt"><input type="radio" name="mapSize" value="grande"><span><b>Grande</b><small>960×640 · exploração longa</small></span><i class="mapThumb" data-size="grande" aria-hidden="true"></i></label>
      </fieldset>
      <button id="makeWorld" class="primary">Criar e salvar</button>
    </div>
    <p id="worldMsg" role="status"></p>
    <button id="backWorlds">Voltar</button>
  </div>
  <div id="prefs" hidden>
    <div class="sheetHead">${svg('settings')}<h2>Configurações</h2></div>
    <label class="toggle"><input id="rich" type="checkbox"><span><b>Terreno detalhado</b><small>Mais detalhes ao aproximar. Desligue para poupar bateria.</small></span></label>
    <label class="toggle"><input id="large" type="checkbox"><span><b>Texto ampliado</b><small>Menus e botões maiores.</small></span></label>
    <button id="backPrefs">Voltar</button>
  </div>`);
  article.insertAdjacentHTML('beforeend', `
  <div id="help" hidden>
    <div class="sheetHead">${svg('book')}<h2>Como jogar</h2></div>
    <ol class="steps">
      <li><b>Funde o reino.</b> Crie um mundo, escolha a dificuldade, entre no save, toque numa clareira de terra firme e confirme.</li>
      <li><b>Construa.</b> Casas criam vagas; serrarias, pedreiras e fazendas produzem.</li>
      <li><b>Atribua famílias.</b> Selecione uma construção e use + Família para produzir.</li>
      <li><b>Cresça.</b> Em Desenvolvimento, cumpra as metas e avance até a cidade fortificada.</li>
      <li><b>Enfrente os rivais.</b> Até três casas inimigas disputam o vale. Toque no estandarte delas ou no botão Rivais para negociar, trocar presentes, firmar trégua/aliança ou atacar.</li>
      <li><b>Batalha de tropas.</b> Treine lanceiros, arqueiros e cavalaria no quartel e escolha uma tática a cada rodada: assalto, chuva de flechas ou flanco.</li>
    </ol>
    <p class="tip">O ano tem quatro estações: verão e outono rendem mais nas fazendas; no inverno elas param e a comida consome mais. Estoque no outono e construa celeiros. Rivais em guerra saqueiam recursos; torres, castelo e um exército forte ajudam a repelir as incursões.</p>
    <button id="backHelp">Voltar</button>
  </div>
  <div id="restart" hidden>
    <div class="sheetHead">${svg('hammer')}<h2>Fundar outro reino?</h2></div>
    <p class="tip">Uma nova partida substitui a vila salva neste navegador.</p>
    <button id="backRestart" class="primary">Manter minha vila</button>
    <button id="erase" class="danger" style="margin-top:7px">Substituir e recomeçar</button>
  </div>`);
}

/* ---- diálogos de rivais, batalha e ferramentas internas ---- */
document.body.insertAdjacentHTML('beforeend', `
<dialog id="rivalsBox">
  <div class="dialogIcon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-shield"/></svg></div>
  <h2>Rivais do vale</h2>
  <p class="rivalIntro">Cada rival cresce, cobra respeito e pode atacar seu reino. Toque em um rival para negociar ou lutar.</p>
  <div id="rivalsList"></div>
  <button id="rivalsClose">Fechar</button>
</dialog>
<dialog id="battleBox">
  <div class="dialogIcon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-sword"/></svg></div>
  <h2 id="battleTitle">Batalha de tropas</h2>
  <p id="battleInfo"></p>
  <p id="battleLog" role="status" aria-live="polite"></p>
  <div id="battleActions"></div>
  <button id="battleRetreat">Recuar do combate</button>
</dialog>
<dialog id="devBox">
  <div class="dialogIcon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-hammer"/></svg></div>
  <h2>Ferramentas internas</h2>
  <p class="devWarn">Uso de desenvolvimento. Remover antes do lançamento.</p>
  <div class="devGrid">
    <button id="devGold">+1.000 ouro</button>
    <button id="devGoods">+500 de cada</button>
    <button id="devArmy">+10 lanceiros, arqueiros e cavalaria</button>
    <button id="devUnlock">Liberar tudo</button>
  </div>
  <label class="toggle"><input id="devSpeed" type="checkbox"><span><b>Tempo em 2x</b><small>Adianta dois ciclos por vez.</small></span></label>
  <label class="toggle"><input id="devInfinite" type="checkbox"><span><b>Recursos infinitos</b><small>Mantém os estoques cheios a cada ciclo.</small></span></label>
  <button id="devClose">Fechar</button>
</dialog>`);

/* Acesso discreto: 7 toques no título de Configurações. */
let devTaps=0,devTapTimer=0;
document.getElementById('prefs')?.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.sheetHead'))return;
  clearTimeout(devTapTimer);devTaps++;
  devTapTimer=setTimeout(()=>{devTaps=0},1400);
  if(devTaps>=7){devTaps=0;window.dispatchEvent(new CustomEvent('coroa:dev'))}
});
})();
