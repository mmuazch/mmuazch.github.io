(function(){
  var b=document.querySelector('.menubtn'), n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';});}

  // Highlight the service area in view
  var links=[].slice.call(document.querySelectorAll('.sindex a[href^="#"]'));
  if(links.length&&'IntersectionObserver' in window){
    var map={}; links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.remove('on')});var a=map[en.target.id];if(a)a.classList.add('on');}})},{rootMargin:'-30% 0px -60% 0px'});
    document.querySelectorAll('.svc').forEach(function(s){io.observe(s)});
  }

  // Quote form -> WhatsApp
  var f=document.getElementById('qform');
  if(f){
    var p=new URLSearchParams(location.search).get('service'), sel=document.getElementById('svcsel');
    if(p&&sel){var found=[].slice.call(sel.options).find(function(o){return o.text===p}); if(found){sel.value=found.value||found.text;} else {var t=f.querySelector('textarea'); if(t&&!t.value) t.value=p+': ';}}
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var d=new FormData(f), name=(d.get('name')||'').trim(), det=(d.get('details')||'').trim(), err=document.getElementById('ferr');
      if(!name||!det){err.hidden=false; (name?f.details:f.name).focus(); return;}
      err.hidden=true;
      var lines=['Hello MMC, I would like a quote.','','Name: '+name];
      if(d.get('company'))lines.push('Company: '+d.get('company'));
      if(d.get('city'))lines.push('City/country: '+d.get('city'));
      if(d.get('service'))lines.push('Service: '+d.get('service'));
      lines.push('','Details: '+det);
      window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
    });
  }
})();
(function(){
  var chips=[].slice.call(document.querySelectorAll('.ichip')), out=document.getElementById('iout'), P=window.MMC_PRODUCTS||{};
  if(!chips.length||!out)return;
  function show(c){
    chips.forEach(function(x){x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});
    var names=c.dataset.p.split(', ');
    out.innerHTML='<h3>For '+c.textContent.toLowerCase()+'</h3>'+names.map(function(n){var p=P[n]||{};return '<a href="#'+(p.a||'')+'"><b>'+n+'</b><span>'+(p.d||'')+'</span></a>'}).join('');
  }
  chips.forEach(function(c){c.addEventListener('click',function(){show(c)})});
  show(chips[0]);
})();
