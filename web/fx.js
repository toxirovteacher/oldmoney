/* Small shared helpers: reveal on scroll and gentle parallax. No libraries. */
(function(){
  var d=document, calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.documentElement.classList.add('js');
  function ready(f){ if(d.readyState!=='loading') f(); else d.addEventListener('DOMContentLoaded',f); }
  ready(function(){
    var els=[].slice.call(d.querySelectorAll('.rv'));
    if(!('IntersectionObserver' in window)||calm){ els.forEach(function(e){e.classList.add('in');}); }
    else{
      var io=new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }); },{threshold:.12, root:null});
      els.forEach(function(e){ io.observe(e); });
    }
    var par=[].slice.call(d.querySelectorAll('[data-par],[data-parx]'));
    if(!par.length||calm) return;
    var tick=false;
    function run(){
      tick=false; var vh=innerHeight;
      par.forEach(function(e){
        var r=e.parentElement.getBoundingClientRect();
        if(r.bottom<-200||r.top>vh+200) return;
        var mid=(r.top+r.height/2-vh/2);
        var y=e.dataset.par?(-mid*parseFloat(e.dataset.par)):0, x=e.dataset.parx?(-mid*parseFloat(e.dataset.parx)):0;
        e.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
      });
    }
    function req(){ if(!tick){ tick=true; requestAnimationFrame(run); } }
    addEventListener('scroll',req,{passive:true}); addEventListener('resize',req); run();
  });
})();
