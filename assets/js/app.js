// Vanilla ES5 helpers
function q(sel, ctx){ return (ctx||document).querySelector(sel); }
function qa(sel, ctx){ return (ctx||document).querySelectorAll(sel); }
function el(tag, cls, html){ var n=document.createElement(tag); if(cls){ n.className=cls; } if(html!=null){ n.innerHTML=html; } return n; }
function getJSON(path){ return fetch(path).then(function(r){ if(!r.ok){ throw new Error('Failed '+path); } return r.json(); }); }

function eachNode(list, fn){ for(var i=0;i<list.length;i++){ fn(list[i], i); } }

function countUp(elm, to, dur){ dur = dur || 900; var start = window.performance.now(); var from = 0; function step(t){ var p = Math.min(1, (t-start)/dur); var val = Math.floor(from + (to-from)*p); elm.textContent = val.toLocaleString(); if(p<1){ window.requestAnimationFrame(step); } } window.requestAnimationFrame(step); }

window.onload = function(){
  // Year
  var y = q('#year'); if(y){ y.textContent = new Date().getFullYear(); }

  // Smooth hash links
  eachNode(qa('a[href^="#"]'), function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href');
      if(id && id.charAt(0)==='#' && id.length>1){ e.preventDefault(); var tgt = q(id); if(tgt){ tgt.scrollIntoView({behavior:'smooth'}); } }
    });
  });

  // Reveal on scroll
  var io = new IntersectionObserver(function(entries){
    for(var i=0;i<entries.length;i++){
      var en = entries[i];
      if(en.isIntersecting){ en.target.classList.add('show'); io.unobserve(en.target); }
    }
  },{threshold:0.15});
  eachNode(qa('.reveal'), function(r){ io.observe(r); });

  // Bootstrap tooltips (for map pins)
  if(window.bootstrap){
    eachNode(qa('[data-bs-toggle="tooltip"]'), function(t){ new bootstrap.Tooltip(t); });
  }

  // Parallax (direct transform)
  var hero = q('#hero');
  if(hero){
    var inner = q('.container', hero);
    hero.addEventListener('mousemove', function(e){
      var x = (e.clientX/window.innerWidth - 0.5)*2;
      var y = (e.clientY/window.innerHeight - 0.5)*2;
      if(inner){ inner.style.transform = 'translate(' + (x*2).toFixed(1) + 'px, ' + (y*2).toFixed(1) + 'px)'; }
    });
  }

  // To Top
  var toTop = q('#toTop');
  if(toTop){
    window.addEventListener('scroll', function(){ if(window.scrollY>200){ toTop.classList.add('show'); } else { toTop.classList.remove('show'); } });
    toTop.addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  }

  // FEATURES (home)
  (function(){
    var grid = q('#featuresGrid'); if(!grid) return;
    getJSON('assets/data/features.json').then(function(data){
      for(var i=0;i<data.length;i++){
        var f = data[i];
        var col = el('div','col-12 col-md-6 col-lg-3 reveal');
        var icon = f.icon ? f.icon : 'bi-lightning-fill';
        col.appendChild(el('div','card-neon h-100 p-3',
          '<div class="d-flex align-items-start gap-3">'
          + '<div class="icon"><i class="bi ' + icon + '"></i></div>'
          + '<div>'
          +   '<h5 class="mb-1">' + f.title + '</h5>'
          +   '<p class="text-white-50 small mb-0">' + f.desc + '</p>'
          + '</div>'
          + '</div>'
        ));
        grid.appendChild(col); io.observe(col);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // CHARACTERS (home preview)
  (function(){
    var grid = q('#charactersGrid'); if(!grid) return;
    getJSON('assets/data/characters.json').then(function(data){
      for(var i=0;i<Math.min(3,data.length);i++){
        var c = data[i];
        var col = el('div','col-12 col-md-6 col-lg-4 char reveal');
        col.appendChild(el('div','card-neon char-card',
          '<div class="char-img p-3">'
          + '<img src="' + c.image + '" alt="' + c.name + '" class="img-fluid" style="max-height:220px;filter:drop-shadow(0 0 12px rgba(98,0,234,.6))"/>'
          + '</div>'
          + '<div class="p-3">'
          +   '<div class="d-flex align-items-center justify-content-between mb-1">'
          +     '<h5 class="m-0">' + c.name + '</h5>'
          +     '<span class="badge text-bg-dark border" style="border-color:rgba(255,255,255,0.08)">' + c.role + '</span>'
          +   '</div>'
          +   '<p class="text-white-50 small mb-2">' + c.bio + '</p>'
          +   '<div class="d-flex gap-2">'
          +     '<span class="stat">Speed: ' + c.speed + '</span>'
          +     '<span class="stat">Power: ' + c.power + '</span>'
          +   '</div>'
          + '</div>'
          + '<div class="char-details">'
          +   '<div class="skills">'
          +     '<i class="bi bi-lightning"></i>'
          +     '<i class="bi bi-shield-shaded"></i>'
          +     '<i class="bi bi-cpu"></i>'
          +   '</div>'
          + '</div>'
        ));
        grid.appendChild(col); io.observe(col);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // CHARACTERS (full page)
  (function(){
    var grid = q('#charactersPageGrid'); if(!grid) return;
    getJSON('assets/data/characters.json').then(function(data){
      for(var i=0;i<data.length;i++){
        var c = data[i];
        var col = el('div','col-12 col-md-6 col-lg-4 char reveal');
        col.appendChild(el('div','card-neon char-card',
          '<div class="char-img p-3">'
          + '<img src="' + c.image + '" alt="' + c.name + '" class="img-fluid" style="max-height:240px;filter:drop-shadow(0 0 12px rgba(98,0,234,.6))"/>'
          + '</div>'
          + '<div class="p-3">'
          +   '<div class="d-flex align-items-center justify-content-between mb-1">'
          +     '<h5 class="m-0">' + c.name + '</h5>'
          +     '<span class="badge text-bg-dark border" style="border-color:rgba(255,255,255,0.08)">' + c.role + '</span>'
          +   '</div>'
          +   '<p class="text-white-50 small mb-2">' + c.bio + '</p>'
          +   '<div class="d-flex gap-2">'
          +     '<span class="stat">Speed: ' + c.speed + '</span>'
          +     '<span class="stat">Power: ' + c.power + '</span>'
          +   '</div>'
          + '</div>'
          + '<div class="char-details">'
          +   '<div class="skills">'
          +     '<i class="bi bi-lightning"></i>'
          +     '<i class="bi bi-shield-shaded"></i>'
          +     '<i class="bi bi-cpu"></i>'
          +   '</div>'
          + '</div>'
        ));
        grid.appendChild(col); io.observe(col);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // LEADERBOARD (home preview)
  (function(){
    var body = q('#leaderboardBody'); if(!body) return;
    getJSON('assets/data/leaderboard.json').then(function(data){
      data.sort(function(a,b){ return b.score-a.score; });
      for(var i=0;i<Math.min(5,data.length);i++){
        var p = data[i];
        var tr = el('tr','');
        tr.innerHTML = '<td class="text-white-50">' + (i+1) + '</td><td>' + p.player + '</td><td><span class="text-cyan" data-score="' + p.score + '">0</span></td>';
        tr.addEventListener('mouseenter', function(){ this.style.boxShadow='inset 0 0 24px rgba(98,0,234,.35)'; });
        tr.addEventListener('mouseleave', function(){ this.style.boxShadow=''; });
        body.appendChild(tr);
        var span = q('span', tr); countUp(span, p.score);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // LEADERBOARD (full page)
  (function(){
    var body = q('#leaderboardPageBody'); if(!body) return;
    getJSON('assets/data/leaderboard.json').then(function(data){
      data.sort(function(a,b){ return b.score-a.score; });
      for(var i=0;i<data.length;i++){
        var p = data[i];
        var tr = el('tr','');
        tr.innerHTML = '<td class="text-white-50">' + (i+1) + '</td><td>' + p.player + '</td><td><span class="text-cyan" data-score="' + p.score + '">0</span></td>';
        tr.addEventListener('mouseenter', function(){ this.style.boxShadow='inset 0 0 24px rgba(98,0,234,.35)'; });
        tr.addEventListener('mouseleave', function(){ this.style.boxShadow=''; });
        body.appendChild(tr);
        var span = q('span', tr); countUp(span, p.score, 1000);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // GALLERY (full page)
  (function(){
    var grid = q('#galleryGrid'); if(!grid) return;
    getJSON('assets/data/gallery.json').then(function(data){
      for(var i=0;i<data.length;i++){
        var g = data[i];
        var col = el('div','col-6 col-md-4 col-lg-3 reveal');
        col.appendChild(el('div','gallery-item','<img src="' + g.thumb + '" alt="' + (g.alt||g.title) + '" loading="lazy">'));
        grid.appendChild(col); io.observe(col);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // GALLERY (home mini)
  (function(){
    var grid = q('#homeGallery'); if(!grid) return;
    getJSON('assets/data/gallery.json').then(function(data){
      for(var i=0;i<Math.min(6,data.length);i++){
        var g = data[i];
        var col = el('div','col-6 col-md-4 col-lg-2 reveal');
        col.appendChild(el('div','gallery-item','<img src="' + g.thumb + '" alt="' + (g.alt||g.title) + '" loading="lazy">'));
        grid.appendChild(col); io.observe(col);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // Lightbox handler (delegated)
  (function(){
    var modalEl = q('#lightbox'); if(!modalEl || !window.bootstrap) return;
    var imgEl = q('#lbImg'); var modal = new bootstrap.Modal(modalEl);
    document.addEventListener('click', function(e){
      var t = e.target; if(t && t.tagName==='IMG' && t.closest('.gallery-item')){
        imgEl.src = t.getAttribute('src');
        imgEl.alt = t.getAttribute('alt') || 'Preview';
        modal.show();
      }
    });
  })();

  // ROADMAP (home)
  (function(){
    var wrap = q('#roadmapWrap'); if(!wrap) return;
    getJSON('assets/data/roadmap.json').then(function(data){
      for(var i=0;i<data.length;i++){
        var r = data[i];
        var col = el('div','col-12 col-md-6 reveal');
        var itemsHtml = '<ul class="m-0 ps-3 text-white-50 small">';
        for(var j=0;j<r.items.length;j++){ itemsHtml += '<li>' + r.items[j] + '</li>'; }
        itemsHtml += '</ul>';
        col.appendChild(el('div','card-neon p-3',
          '<div class="d-flex align-items-center justify-content-between mb-2">'
          + '<h5 class="m-0">' + r.q + '</h5>'
          + '<span class="badge text-bg-dark border" style="border-color:rgba(255,255,255,0.08)">Planned</span>'
          + '</div>' + itemsHtml
        ));
        wrap.appendChild(col); io.observe(col);
      }
    }).catch(function(e){ console.error(e); });
  })();

  // CONTACT (localStorage)
  (function(){
    var form = q('#contactForm'); if(!form) return;
    var name = q('#name'); var email = q('#email'); var message = q('#message');
    var success = q('#formSuccess'); var list = q('#savedEntries'); var clear = q('#clearEntries');
    var KEY = 'neonrift_form';
    function read(){ try{ return JSON.parse(localStorage.getItem(KEY)) || []; }catch(e){ return []; } }
    function write(arr){ localStorage.setItem(KEY, JSON.stringify(arr)); }
    function render(){
      list.innerHTML = '';
      var arr = read();
      for(var i=0;i<arr.length;i++){
        var it = arr[i];
        var col = el('div','col-12 col-md-6 reveal');
        col.appendChild(el('div','card-neon p-3','<div class="d-flex justify-content-between"><strong>' + it.name + '</strong><span class="text-white-50 small">' + new Date(it.time).toLocaleString() + '</span></div><div class="text-white-50 small">' + it.email + '</div><div class="mt-2">' + it.message + '</div>'));
        list.appendChild(col); io.observe(col);
      }
    }
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(!name.value || !email.value || !message.value) return;
      var arr = read();
      arr.unshift({name:name.value.replace(/^\s+|\s+$/g,''), email:email.value.replace(/^\s+|\s+$/g,''), message:message.value.replace(/^\s+|\s+$/g,''), time:Date.now()});
      write(arr);
      success.className = 'fade-pop';
      success.textContent = 'Saved successfully. Thanks, ' + name.value.replace(/^\s+|\s+$/g,'') + '!';
      // trigger animation
      setTimeout(function(){ success.classList.add('show'); }, 10);
      setTimeout(function(){ success.classList.remove('show'); }, 2200);
      form.reset(); render();
    });
    clear.addEventListener('click', function(){ localStorage.removeItem(KEY); render(); success.textContent=''; });
    render();
  })();

  // Music toggle
  (function(){
    var btn = q('#musicToggle'); var audio = q('#bgm'); if(!btn || !audio) return;
    btn.addEventListener('click', function(){
      if(audio.paused){ audio.play(); btn.innerHTML = '<i class="bi bi-pause-circle"></i>'; }
      else{ audio.pause(); btn.innerHTML = '<i class="bi bi-music-note-beamed"></i>'; }
    });
  })();
};
