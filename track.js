(function () {
  var URL_ = 'https://script.google.com/macros/s/AKfycbyCX3iParmYCeP8t2N13piqfmM2Ij8zsc0mn3tiKOonbK1VkVRt7ajSeI5ApuWdFJBRFA/exec';
  var sid;
  try {
    sid = sessionStorage.getItem('sid');
    if (!sid) { sid = Math.random().toString(36).slice(2, 14); sessionStorage.setItem('sid', sid); }
  } catch (e) { sid = Math.random().toString(36).slice(2, 14); }

  function send(type) {
    return fetch(URL_, { method: 'POST', mode: 'no-cors', keepalive: true,
      body: JSON.stringify({ type: type, sid: sid }) }).catch(function () {});
  }
  window.jyTrack = send;

  if (document.currentScript.dataset.page === 'qr') return;
  send('view');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (a && /^tel:|talk\.naver\.com|pf\.kakao\.com|booking\.naver\.com/.test(a.getAttribute('href') || '')) send('click');
  });
})();
