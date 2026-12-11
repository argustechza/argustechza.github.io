(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  /* menu */
  var mb=d.querySelector('.menu-btn'),nav=d.getElementById('nav');
  if(mb&&nav){
    mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');mb.textContent=o?'Close':'Menu';});
    nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.textContent='Menu';}});
  }
  /* reveal on scroll */
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(e){io.observe(e);});
  }else{els.forEach(function(e){e.classList.add('in');});}
  /* video */
  var v=d.getElementById('argus-video'),pb=d.getElementById('play-btn');
  if(v){
    var conn=navigator.connection||{};
    var slow=conn.saveData||/(^|-)(2g|3g)$/.test(conn.effectiveType||'');
    var big=window.innerWidth>=1100&&!slow;
    var upgraded=false;
    function pick(){
      if(upgraded||!big)return;upgraded=true;
      var src=v.querySelector('source');if(src&&v.currentTime===0){src.src='video/argus-1080.mp4';v.load();}
    }
    function start(){pick();v.controls=true;if(pb)pb.hidden=true;var p=v.play();if(p&&p.catch)p.catch(function(){});}
    if(pb)pb.addEventListener('click',start);
    v.addEventListener('play',function(){if(pb)pb.hidden=true;v.controls=true;});
    v.addEventListener('ended',function(){v.controls=true;});
    v.addEventListener('click',function(){if(pb&&v.paused&&!pb.hidden)start();});
  }
  /* Living Weave background (light, pauses off-screen, respects reduced motion) */
  var c=d.getElementById('weave');
  if(c&&c.getContext){
    var x=c.getContext('2d'),W=0,H=0,pts=[],run=false,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size(){var r=c.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      var n=W<700?26:52;pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.6+.8});}
    function frame(){
      x.clearRect(0,0,W,H);var L=W<700?110:150;
      for(var i=0;i<pts.length;i++){var p=pts[i];if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;}
        for(var j=i+1;j<pts.length;j++){var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,dd=dx*dx+dy*dy;
          if(dd<L*L){x.strokeStyle='rgba(125,211,252,'+(0.34*(1-Math.sqrt(dd)/L)).toFixed(3)+')';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();}}
        x.fillStyle='rgba(186,230,253,.85)';x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();}
      if(run&&!reduce)requestAnimationFrame(frame);
    }
    size();frame();
    window.addEventListener('resize',function(){size();frame();});
    if('IntersectionObserver' in window&&!reduce){
      new IntersectionObserver(function(es){var on=es[0].isIntersecting;if(on&&!run){run=true;requestAnimationFrame(frame);}else if(!on){run=false;}}).observe(c);
    }
  }
})();
