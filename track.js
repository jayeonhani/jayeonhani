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

  // 방문 상세(기기·브라우저·지역·첫 페이지): 방문 세션당 한 번만 기록
  var DETAIL = 'https://script.google.com/macros/s/AKfycbzgSVoyhYyAVh-QD9UwYLs4kpWd-nS_nmLpsGOrV8Dj362-lhtEHiysZU0te55C9Rfs/exec'; // 새 Apps Script 웹앱 URL
  (function () {
    if (!DETAIL) return;
    try { if (sessionStorage.getItem('dt')) return; sessionStorage.setItem('dt', '1'); } catch (e) {}
    var u = navigator.userAgent;
    function pick(list) {
      for (var i = 0; i < list.length; i++) if (list[i][0].test(u)) return list[i][1];
      return '기타';
    }
    var info = {
      os: pick([[/Android/, 'Android'], [/iPhone|iPad|iPod/, 'iOS'], [/Windows/, 'Windows'], [/Mac OS/, 'Mac']]),
      browser: pick([[/NAVER\(inapp/, '네이버 앱'], [/KAKAOTALK/, '카카오톡'], [/Instagram/, '인스타그램'], [/SamsungBrowser/, '삼성 인터넷'], [/Whale/, '웨일'], [/Edg/, '엣지'], [/Chrome|CriOS/, '크롬'], [/Safari/, '사파리']]),
      page: location.pathname.split('/').pop() || 'index.html'
    };
    function save(region) {
      info.region = region;
      fetch(DETAIL, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify(info) }).catch(function () {});
    }
    fetch('https://get.geojs.io/v1/ip/geo.json')
      .then(function (r) { return r.json(); })
      .then(function (g) { save(g.country_code === 'KR' ? (g.city || g.region || '국내 미상') : '해외 ' + (g.country_code || '')); })
      .catch(function () { save('알 수 없음'); });
  })();
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (a && /^tel:|talk\.naver\.com|pf\.kakao\.com|booking\.naver\.com/.test(a.getAttribute('href') || '')) send('click');
  });
})();
