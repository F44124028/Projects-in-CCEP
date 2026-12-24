// 人物誌：點按鈕展開或收起那個人的完整內容。電腦版一次只開一個人。
(function(){
  var buttons = [].slice.call(document.querySelectorAll('.persona-btn'));
  var wide = window.matchMedia('(min-width:761px)');

  function set(btn, open){
    document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('span').textContent = open ? '收起' : '看完整內容';
  }

  buttons.forEach(function(btn){
    set(btn, false);
    btn.addEventListener('click', function(){
      var open = btn.getAttribute('aria-expanded') !== 'true';
      if(open && wide.matches) buttons.forEach(function(other){ if(other !== btn) set(other, false); });
      set(btn, open);
    });
  });
})();
