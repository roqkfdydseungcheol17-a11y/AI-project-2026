// 화면 폭에 맞춰 A3 포스터를 줄여 보여 주고, 인쇄할 때는 원래 크기로 돌린다.
(function () {
  var root = document.documentElement;
  var sheet = document.querySelector('.sheet');
  var W = 1123; // 297mm
  if (/[?&]shot\b/.test(location.search)) {
    root.classList.add('shot');
    var mark = function () { root.setAttribute('data-overflow', String(sheet.scrollHeight - sheet.clientHeight)); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(mark);
    return;
  }
  function fit() { sheet.style.zoom = Math.min(1, (root.clientWidth - 16) / W); }
  addEventListener('resize', fit);
  addEventListener('beforeprint', function () { sheet.style.zoom = 1; });
  addEventListener('afterprint', fit);
  fit();
})();
