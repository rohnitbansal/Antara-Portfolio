(function(){
  var data = JSON.parse(document.getElementById('portfolio-data').textContent);

  function pad(n){ return n < 10 ? '0'+n : ''+n; }

  // ---------- render emailers ----------
  var gEmail = document.getElementById('grid-emailers');
  data.emailers.forEach(function(item, idx){
    var card = document.createElement('div');
    card.className = 'card';
    card.innerHTML =
      '<img src="'+item.file+'" alt="'+item.title+'" loading="lazy">' +
      '<div class="overlay"><div class="meta">' +
        '<span class="num">Look '+pad(item.n)+'</span>' +
        '<span class="ttl">'+item.title+'</span>' +
        '<span class="tag">'+item.tag+'</span>' +
      '</div></div>';
    card.addEventListener('click', function(){ openImageLightbox('emailers', idx); });
    gEmail.appendChild(card);
  });

  // ---------- render social ----------
  var gSocial = document.getElementById('grid-social');
  data.social.forEach(function(item, idx){
    var card = document.createElement('div');
    card.className = 'card';
    card.innerHTML =
      '<img src="'+item.file+'" alt="'+item.title+'" loading="lazy">' +
      '<div class="overlay"><div class="meta">' +
        '<span class="num">No. '+pad(item.n)+'</span>' +
        '<span class="ttl">'+item.title+'</span>' +
        '<span class="tag">'+item.tag+'</span>' +
      '</div></div>';
    card.addEventListener('click', function(){ openImageLightbox('social', idx); });
    gSocial.appendChild(card);
  });

  // ---------- render reels ----------
  var gReels = document.getElementById('grid-reels');
  data.reels.forEach(function(item, idx){
    var card = document.createElement('div');
    card.className = 'reel-card';
    card.innerHTML =
      '<img src="'+item.poster+'" alt="'+item.title+'" loading="lazy">' +
      '<div class="play"><span>' +
        '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2.5L13 8L4 13.5V2.5Z" fill="#F1E7D3"/></svg>' +
      '</span></div>' +
      '<div class="r-meta">' +
        '<div class="num">Film '+pad(item.n)+'</div>' +
        '<div class="ttl">'+item.title+'</div>' +
        '<div class="tag">'+item.tag+'</div>' +
      '</div>';
    card.addEventListener('click', function(){ openVideoLightbox(idx); });
    gReels.appendChild(card);
  });

  // ---------- lightbox logic ----------
  var lb = document.getElementById('lightbox');
  var lbContent = document.getElementById('lbContent');
  var lbCaption = document.getElementById('lbCaption');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbClose = document.getElementById('lbClose');

  var currentSet = null; // 'emailers' | 'social' | null for video
  var currentIdx = 0;

  function openImageLightbox(set, idx){
    currentSet = set;
    currentIdx = idx;
    renderImage();
    lb.classList.add('open');
  }

  function renderImage(){
    var item = data[currentSet][currentIdx];
    lbContent.innerHTML = '<img src="'+item.file+'" alt="'+item.title+'">';
    lbCaption.textContent = item.title + ' — ' + item.tag;
    lbPrev.style.display = 'block';
    lbNext.style.display = 'block';
  }

  function openVideoLightbox(idx){
    currentSet = 'reels';
    currentIdx = idx;
    renderVideo();
    lb.classList.add('open');
  }

  function renderVideo(){
    var item = data.reels[currentIdx];
    lbContent.innerHTML = '<video src="'+item.video+'" controls autoplay playsinline poster="'+item.poster+'"></video>';
    lbCaption.textContent = item.title + ' — ' + item.tag;
    lbPrev.style.display = 'block';
    lbNext.style.display = 'block';
  }

  function step(dir){
    if(!currentSet) return;
    var len = data[currentSet].length;
    currentIdx = (currentIdx + dir + len) % len;
    if(currentSet === 'reels') renderVideo(); else renderImage();
  }

  function closeLb(){
    lb.classList.remove('open');
    lbContent.innerHTML = '';
  }

  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', function(e){ e.stopPropagation(); step(-1); });
  lbNext.addEventListener('click', function(e){ e.stopPropagation(); step(1); });
  lb.addEventListener('click', function(e){ if(e.target === lb) closeLb(); });
  document.addEventListener('keydown', function(e){
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape') closeLb();
    if(e.key === 'ArrowLeft') step(-1);
    if(e.key === 'ArrowRight') step(1);
  });

  window.openImageLightbox = openImageLightbox;
  window.openVideoLightbox = openVideoLightbox;
})();
