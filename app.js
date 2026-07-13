const DATA = {
  categories: [
    { id: 'history', icon: '🏛️', tr: 'Tarihi Alanlar', en: 'Historic Sites' },
    { id: 'island', icon: '⛵', tr: 'Adalar', en: 'Islands' },
    { id: 'city', icon: '🏙️', tr: 'Şehir Merkezi', en: 'City Center' },
    { id: 'nature', icon: '🌿', tr: 'Doğa & Plaj', en: 'Nature & Beach' },
    { id: 'museum', icon: '🎧', tr: 'Müzeler', en: 'Museums' }
  ],
  places: [
    {
      id: 'sehitler-abidesi', name: 'Çanakkale Şehitler Abidesi', category: 'history', area: 'Seddülbahir',
      lat: 40.0507, lng: 26.2180, duration: '45–60 dk', icon: '🏛️',
      image: 'assets/sehitlik.svg',
      description: 'Gelibolu Yarımadası ziyaretinin simge duraklarından biri. Anıt çevresi, tören alanı ve boğaz manzarasıyla rota başlangıcı için güçlü bir nokta.',
      tags: ['Tarih', 'Manzara', 'Açık alan']
    },
    {
      id: 'conkbayiri', name: 'Conkbayırı', category: 'history', area: 'Gelibolu',
      lat: 40.2467, lng: 26.2874, duration: '40 dk', icon: '🎖️',
      image: 'assets/conkbayiri.svg',
      description: 'Gelibolu kara muharebelerinin izlerini taşıyan, yürüyüş yolları ve anıtlarıyla öne çıkan tarihi bölge.',
      tags: ['Tarih', 'Yürüyüş', 'Anıt']
    },
    {
      id: 'kilitbahir', name: 'Kilitbahir Kalesi', category: 'history', area: 'Kilitbahir',
      lat: 40.1471, lng: 26.3783, duration: '60 dk', icon: '🏰',
      image: 'assets/kilitbahir.svg',
      description: 'Boğazın en dar noktasında yükselen etkileyici kale; panoramik manzara ve tarih odaklı bir şehir geçişi sunar.',
      tags: ['Kale', 'Müze', 'Manzara']
    },
    {
      id: 'troya', name: 'Troya Antik Kenti', category: 'history', area: 'Tevfikiye',
      lat: 39.9575, lng: 26.2389, duration: '2 saat', icon: '🐴',
      image: 'assets/troya.svg',
      description: 'Katmanlı yerleşim tarihi, yürüyüş güzergâhı ve müze ziyaretiyle yarım günlük planlara uygun antik kent deneyimi.',
      tags: ['Antik kent', 'Arkeoloji', 'Müze']
    },
    {
      id: 'bozcaada-kale', name: 'Bozcaada Kalesi', category: 'island', area: 'Bozcaada',
      lat: 39.8357, lng: 26.0749, duration: '45 dk', icon: '🏰',
      image: 'assets/bozcaada.svg',
      description: 'Ada merkezine girişte karşılayan kale, liman manzarası ve gün batımı öncesi kısa keşif için ideal.',
      tags: ['Ada', 'Kale', 'Fotoğraf']
    },
    {
      id: 'bozcaada-sokaklari', name: 'Bozcaada Sokakları', category: 'island', area: 'Bozcaada Merkez',
      lat: 39.8345, lng: 26.0693, duration: '90 dk', icon: '📷',
      image: 'assets/bozcaada-street.svg',
      description: 'Taş evler, renkli kapılar, küçük dükkânlar ve yerel lezzet duraklarıyla yürüyerek keşfedilen ada merkezi.',
      tags: ['Yürüyüş', 'Yeme–içme', 'Fotoğraf']
    },
    {
      id: 'ayazma', name: 'Ayazma Plajı', category: 'nature', area: 'Bozcaada',
      lat: 39.8048, lng: 26.0029, duration: '2–4 saat', icon: '🏖️',
      image: 'assets/ayazma.svg',
      description: 'Bozcaada’nın güney kıyısında deniz molası ve günün sakin bölümünü geçirmek için tercih edilen plaj.',
      tags: ['Plaj', 'Deniz', 'Dinlenme']
    },
    {
      id: 'aynalicarsi', name: 'Aynalı Çarşı', category: 'city', area: 'Çanakkale Merkez',
      lat: 40.1478, lng: 26.4030, duration: '25 dk', icon: '🛍️',
      image: 'assets/merkez.svg',
      description: 'Şehir merkezinde kısa yürüyüş, alışveriş ve kordon rotasına bağlanmak için kolay ulaşılabilir bir durak.',
      tags: ['Çarşı', 'Şehir', 'Alışveriş']
    },
    {
      id: 'kordon', name: 'Çanakkale Kordon', category: 'city', area: 'Çanakkale Merkez',
      lat: 40.1507, lng: 26.4027, duration: '60–90 dk', icon: '🌊',
      image: 'assets/kordon.svg',
      description: 'Boğaz kıyısında yürüyüş, Truva Atı çevresi ve akşam yemeği için şehir merkezinin en rahat rotası.',
      tags: ['Sahil', 'Yürüyüş', 'Akşam']
    },
    {
      id: 'troya-muzesi', name: 'Troya Müzesi', category: 'museum', area: 'Tevfikiye',
      lat: 39.9553, lng: 26.2436, duration: '90 dk', icon: '🏺',
      image: 'assets/troya-museum.svg',
      description: 'Troya ve çevresinin arkeolojik birikimini çağdaş sergileme diliyle sunan, antik kent gezisini tamamlayan müze.',
      tags: ['Müze', 'Arkeoloji', 'Kapalı alan']
    }
  ],
  routes: [
    {
      id: 'gelibolu-1gun', title: 'Gelibolu Şehitlikleri', subtitle: 'Tarihin izinde tam gün', category: 'history', duration: '7 saat', distance: '68 km', stops: ['kilitbahir','sehitler-abidesi','conkbayiri'], image: 'assets/route-gelibolu.svg', featured: true,
      description: 'Kilitbahir’den başlayıp yarımadanın güney ve kuzey hatlarındaki temel anma noktalarını bir güne sığdıran örnek rota.'
    },
    {
      id: 'bozcaada-1gun', title: 'Bozcaada Bir Gün', subtitle: 'Sokaklar, kale ve deniz', category: 'island', duration: '8 saat', distance: '24 km', stops: ['bozcaada-kale','bozcaada-sokaklari','ayazma'], image: 'assets/route-bozcaada.svg', featured: true,
      description: 'Ada merkezindeki yürüyüşle başlayıp plaj molasıyla devam eden, gün batımı saatine göre esnetilebilen plan.'
    },
    {
      id: 'merkez-aksam', title: 'Çanakkale Merkez Akşamı', subtitle: 'Kordon ve şehir lezzetleri', category: 'city', duration: '3 saat', distance: '3 km', stops: ['aynalicarsi','kordon'], image: 'assets/route-center.svg', featured: true,
      description: 'Feribot iskelesi çevresinde kısa sürede uygulanabilen, yürüyüş ve akşam yemeği odaklı şehir rotası.'
    },
    {
      id: 'troya-yarimgun', title: 'Troya Keşfi', subtitle: 'Antik kent ve müze', category: 'history', duration: '4 saat', distance: '6 km', stops: ['troya-muzesi','troya'], image: 'assets/route-troya.svg', featured: false,
      description: 'Müze ile antik kenti aynı planda birleştiren, tarih ve arkeoloji meraklılarına yönelik yarım günlük rota.'
    },
    {
      id: 'bogaz-hatti', title: 'Boğaz Manzaraları', subtitle: 'Kale ve sahil yürüyüşü', category: 'nature', duration: '4 saat', distance: '10 km', stops: ['kilitbahir','kordon'], image: 'assets/route-bosphorus.svg', featured: false,
      description: 'İki yakadaki boğaz manzaralarını feribot geçişiyle birleştiren, fotoğraf ve yürüyüş odaklı rota.'
    }
  ]
};

const state = {
  language: localStorage.getItem('cg-language') || 'tr',
  favorites: JSON.parse(localStorage.getItem('cg-favorites') || '[]'),
  map: null,
  markers: [],
  userMarker: null,
  deferredPrompt: null
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const byId = id => document.getElementById(id);

function escapeHtml(text) {
  return String(text).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
}

function label(key) {
  const dict = {
    tr: { home:'Ana Sayfa', routes:'Rotalar', map:'Harita', favorites:'Favoriler', saved:'Favorilere eklendi', removed:'Favorilerden çıkarıldı', empty:'Henüz favori eklemedin.', places:'durak', start:'Rotayı Başlat', directions:'Yol Tarifi', detail:'Detayı Aç', install:'Uygulamayı yükle' },
    en: { home:'Home', routes:'Routes', map:'Map', favorites:'Favorites', saved:'Added to favorites', removed:'Removed from favorites', empty:'No favorites yet.', places:'stops', start:'Start Route', directions:'Directions', detail:'Open Detail', install:'Install app' }
  };
  return dict[state.language][key] || key;
}

function showToast(message) {
  const toast = byId('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove('show'), 2200);
}

function categoryName(id) {
  const cat = DATA.categories.find(c => c.id === id);
  return cat ? cat[state.language] : id;
}

function renderCategories() {
  byId('categoryGrid').innerHTML = DATA.categories.map(cat => {
    const count = DATA.places.filter(p => p.category === cat.id).length;
    return `<button class="category-card" data-action="filter-category" data-category="${cat.id}">
      <span class="category-icon">${cat.icon}</span>
      <strong>${escapeHtml(cat[state.language])}</strong>
      <small>${count} ${label('places')}</small>
    </button>`;
  }).join('');
}

function routeCard(route) {
  return `<button class="route-card" data-action="open-route" data-route-id="${route.id}">
    <span class="route-cover" style="background-image:url('${route.image}')"></span>
    <span class="route-shade"></span>
    <span class="route-content">
      <span class="route-badge">${escapeHtml(categoryName(route.category))}</span>
      <h3>${escapeHtml(route.title)}</h3>
      <span class="route-meta"><span>◷ ${route.duration}</span><span>⌖ ${route.distance}</span><span>• ${route.stops.length} ${label('places')}</span></span>
    </span>
  </button>`;
}

function renderRoutes(filter = 'all') {
  const filtered = filter === 'all' ? DATA.routes : DATA.routes.filter(r => r.category === filter);
  byId('routeGrid').innerHTML = filtered.map(routeCard).join('');
  byId('featuredRoutes').innerHTML = DATA.routes.filter(r => r.featured).map(routeCard).join('');
}

function placeRow(place) {
  const fav = state.favorites.includes(place.id);
  return `<article class="place-row" data-place-id="${place.id}">
    <img class="place-thumb" src="${place.image}" alt="" />
    <button class="place-info" data-action="open-place" data-place-id="${place.id}" style="border:0;background:transparent;text-align:left;padding:0;cursor:pointer">
      <h3>${escapeHtml(place.name)}</h3>
      <p>${escapeHtml(place.area)} · ${escapeHtml(place.duration)}</p>
      <span class="place-tags">${place.tags.slice(0,2).map(t => `<span class="mini-tag">${escapeHtml(t)}</span>`).join('')}</span>
    </button>
    <button class="favorite-btn" data-action="toggle-favorite" data-place-id="${place.id}" aria-label="Favoriye ekle">${fav ? '♥' : '♡'}</button>
  </article>`;
}

function renderPlaces() {
  byId('popularPlaces').innerHTML = DATA.places.slice(0,5).map(placeRow).join('');
  renderFavorites();
}

function renderFavorites() {
  const items = DATA.places.filter(p => state.favorites.includes(p.id));
  byId('favoriteList').innerHTML = items.length
    ? items.map(placeRow).join('')
    : `<div class="empty-state"><div class="empty-icon">♡</div><h3>${label('empty')}</h3><p>Bir yerin yanındaki kalp simgesine dokun.</p></div>`;
}

function openRoute(id) {
  const route = DATA.routes.find(r => r.id === id);
  if (!route) return;
  const stops = route.stops.map((id, i) => {
    const p = DATA.places.find(x => x.id === id);
    return `<div class="stop-item"><span class="stop-number">${i+1}</span><div><strong>${escapeHtml(p.name)}</strong><div style="color:var(--muted);font-size:12px;margin-top:4px">${escapeHtml(p.area)} · ${escapeHtml(p.duration)}</div></div></div>`;
  }).join('');
  byId('detailContent').innerHTML = `
    <div class="detail-hero" style="background-image:url('${route.image}')"></div>
    <div class="detail-body">
      <span class="eyebrow dark">${escapeHtml(categoryName(route.category))}</span>
      <h2>${escapeHtml(route.title)}</h2>
      <p>${escapeHtml(route.description)}</p>
      <div class="detail-stat-grid">
        <div class="detail-stat"><small>Süre</small><strong>${route.duration}</strong></div>
        <div class="detail-stat"><small>Mesafe</small><strong>${route.distance}</strong></div>
        <div class="detail-stat"><small>Durak</small><strong>${route.stops.length}</strong></div>
      </div>
      <h3>Rota durakları</h3>
      <div class="stop-list">${stops}</div>
      <div class="detail-actions">
        <button class="primary-btn" data-action="show-route-map" data-route-id="${route.id}">${label('start')}</button>
      </div>
    </div>`;
  byId('detailDialog').showModal();
}

function openPlace(id) {
  const place = DATA.places.find(p => p.id === id);
  if (!place) return;
  const fav = state.favorites.includes(place.id);
  byId('detailContent').innerHTML = `
    <div class="detail-hero" style="background-image:url('${place.image}')"></div>
    <div class="detail-body">
      <span class="eyebrow dark">${escapeHtml(categoryName(place.category))}</span>
      <h2>${escapeHtml(place.name)}</h2>
      <p>${escapeHtml(place.description)}</p>
      <div class="detail-stat-grid">
        <div class="detail-stat"><small>Bölge</small><strong>${escapeHtml(place.area)}</strong></div>
        <div class="detail-stat"><small>Önerilen süre</small><strong>${escapeHtml(place.duration)}</strong></div>
        <div class="detail-stat"><small>Kategori</small><strong>${escapeHtml(categoryName(place.category))}</strong></div>
      </div>
      <div class="place-tags">${place.tags.map(t => `<span class="mini-tag">${escapeHtml(t)}</span>`).join('')}</div>
      <div class="detail-actions">
        <button class="glass-btn" style="background:var(--sand);color:var(--navy);border:0" data-action="toggle-favorite" data-place-id="${place.id}">${fav ? '♥ Favorilerde' : '♡ Favoriye ekle'}</button>
        <button class="primary-btn" data-action="directions" data-place-id="${place.id}">${label('directions')}</button>
      </div>
    </div>`;
  byId('detailDialog').showModal();
}

function toggleFavorite(id) {
  const index = state.favorites.indexOf(id);
  if (index >= 0) {
    state.favorites.splice(index, 1);
    showToast(label('removed'));
  } else {
    state.favorites.push(id);
    showToast(label('saved'));
  }
  localStorage.setItem('cg-favorites', JSON.stringify(state.favorites));
  renderPlaces();
  if (byId('detailDialog').open) openPlace(id);
}

function initMap() {
  if (state.map || typeof L === 'undefined') return;
  state.map = L.map('map', {
    zoomControl: false,
    dragging: true,
    touchZoom: true,
    doubleClickZoom: true,
    scrollWheelZoom: true,
    bounceAtZoomLimits: false
  }).setView([40.07, 26.30], 9);
  L.control.zoom({ position: 'bottomright' }).addTo(state.map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(state.map);
  renderMapMarkers();

  // Safari/iOS'in harita üzerinde sayfanın ölçeğini değiştirmesini engeller.
  const mapElement = byId('map');
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(eventName => {
    mapElement.addEventListener(eventName, event => event.preventDefault(), { passive: false });
  });
}

function markerColor(category) {
  return ({history:'#c83d3d', island:'#2e86ab', city:'#8d6e63', nature:'#3a7d44', museum:'#8b5fbf'})[category] || '#102a43';
}

function makeMarkerIcon(place) {
  return L.divIcon({
    className: '',
    html: `<div style="width:38px;height:38px;border-radius:13px 13px 13px 4px;transform:rotate(-45deg);display:grid;place-items:center;background:${markerColor(place.category)};box-shadow:0 7px 18px rgba(16,42,67,.25);border:3px solid white"><span style="transform:rotate(45deg);font-size:17px">${place.icon}</span></div>`,
    iconSize: [38,38], iconAnchor: [18,36], popupAnchor:[0,-35]
  });
}

function renderMapMarkers(items = DATA.places) {
  if (!state.map) return;
  state.markers.forEach(m => state.map.removeLayer(m));
  state.markers = items.map(place => {
    const m = L.marker([place.lat, place.lng], { icon: makeMarkerIcon(place) }).addTo(state.map);
    m.bindPopup(`<div class="map-popup"><h3>${escapeHtml(place.name)}</h3><p>${escapeHtml(place.area)} · ${escapeHtml(place.duration)}</p><button onclick="window.openPlaceFromMap('${place.id}')" style="margin-top:8px;border:0;background:#102a43;color:white;border-radius:8px;padding:7px 9px">${label('detail')}</button></div>`);
    return m;
  });
}
window.openPlaceFromMap = id => openPlace(id);

function navigate(view) {
  const isMapView = view === 'map';

  // Haritaya geçerken sayfayı üstte sabitle; kaydırma yalnızca harita içinde kalsın.
  if (isMapView) window.scrollTo(0, 0);
  document.body.classList.toggle('map-mode', isMapView);

  $$('.view').forEach(v => v.classList.remove('active'));
  $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.nav === view));
  const target = byId(`${view}View`);
  if (target) target.classList.add('active');

  if (isMapView) {
    initMap();
    requestAnimationFrame(() => state.map?.invalidateSize());
    setTimeout(() => state.map?.invalidateSize(), 150);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  history.replaceState(null, '', `#${view}`);
}

function locateUser() {
  if (!navigator.geolocation) return showToast('Konum özelliği desteklenmiyor.');
  navigator.geolocation.getCurrentPosition(pos => {
    navigate('map');
    const latlng = [pos.coords.latitude, pos.coords.longitude];
    if (state.userMarker) state.map.removeLayer(state.userMarker);
    state.userMarker = L.circleMarker(latlng, { radius:9, color:'#fff', weight:4, fillColor:'#2e86de', fillOpacity:1 }).addTo(state.map).bindPopup('Buradasın').openPopup();
    state.map.setView(latlng, 13);
  }, () => showToast('Konum izni alınamadı.'));
}

function showRouteOnMap(id) {
  const route = DATA.routes.find(r => r.id === id);
  if (!route) return;
  byId('detailDialog').close();
  navigate('map');
  const places = route.stops.map(id => DATA.places.find(p => p.id === id));
  renderMapMarkers(places);
  const bounds = L.latLngBounds(places.map(p => [p.lat,p.lng]));
  state.map.fitBounds(bounds, { padding:[50,50] });
  showToast(`${route.title} haritada gösteriliyor.`);
}

function filterCategory(id) {
  navigate('map');
  const items = DATA.places.filter(p => p.category === id || (id === 'museum' && p.category === 'museum'));
  renderMapMarkers(items);
  if (items.length) state.map.fitBounds(L.latLngBounds(items.map(p => [p.lat,p.lng])), { padding:[45,45] });
}

function search(query) {
  const box = byId('searchResults');
  const q = query.trim().toLocaleLowerCase('tr');
  if (!q) { box.hidden = true; return; }
  const results = [
    ...DATA.places.filter(p => `${p.name} ${p.area} ${p.tags.join(' ')}`.toLocaleLowerCase('tr').includes(q)).map(p => ({type:'place', id:p.id, title:p.name, meta:`${p.area} · ${categoryName(p.category)}`})),
    ...DATA.routes.filter(r => `${r.title} ${r.subtitle}`.toLocaleLowerCase('tr').includes(q)).map(r => ({type:'route', id:r.id, title:r.title, meta:`${r.duration} · ${r.distance}`}))
  ].slice(0,7);
  box.innerHTML = results.length ? results.map(r => `<button class="search-result" data-action="open-${r.type}" data-${r.type}-id="${r.id}"><span><strong>${escapeHtml(r.title)}</strong><small>${escapeHtml(r.meta)}</small></span><b>→</b></button>`).join('') : `<div style="padding:18px;color:var(--muted)">Sonuç bulunamadı.</div>`;
  box.hidden = false;
}

function applyLanguage() {
  localStorage.setItem('cg-language', state.language);
  byId('langButton').textContent = state.language === 'tr' ? 'EN' : 'TR';
  byId('installButton').textContent = label('install');
  const navLabels = [label('home'), label('routes'), label('map'), label('favorites')];
  $$('.nav-item small').forEach((el,i) => el.textContent = navLabels[i]);
  renderCategories(); renderRoutes(); renderPlaces();
  if (state.map) renderMapMarkers();
}

function bindEvents() {
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action], [data-nav]');
    if (!el) return;
    if (el.dataset.nav) navigate(el.dataset.nav);
    const action = el.dataset.action;
    if (action === 'open-route') openRoute(el.dataset.routeId);
    if (action === 'open-place') openPlace(el.dataset.placeId);
    if (action === 'toggle-favorite') toggleFavorite(el.dataset.placeId);
    if (action === 'show-route-map') showRouteOnMap(el.dataset.routeId);
    if (action === 'filter-category') filterCategory(el.dataset.category);
    if (action === 'directions') {
      const p = DATA.places.find(x => x.id === el.dataset.placeId);
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`, '_blank', 'noopener');
    }
  });
  byId('closeDialog').addEventListener('click', () => byId('detailDialog').close());
  byId('detailDialog').addEventListener('click', e => { if (e.target === byId('detailDialog')) byId('detailDialog').close(); });
  byId('searchInput').addEventListener('input', e => search(e.target.value));
  byId('searchInput').addEventListener('blur', () => setTimeout(() => byId('searchResults').hidden = true, 180));
  byId('locateButton').addEventListener('click', locateUser);
  byId('nearMeButton').addEventListener('click', locateUser);
  byId('langButton').addEventListener('click', () => { state.language = state.language === 'tr' ? 'en' : 'tr'; applyLanguage(); });
  byId('routeFilters').addEventListener('click', e => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    $$('.chip', byId('routeFilters')).forEach(c => c.classList.remove('active'));
    chip.classList.add('active'); renderRoutes(chip.dataset.filter);
  });
  const resizeMap = () => {
    if (document.body.classList.contains('map-mode')) {
      requestAnimationFrame(() => state.map?.invalidateSize());
    }
  };
  window.addEventListener('resize', resizeMap);
  window.addEventListener('orientationchange', () => setTimeout(resizeMap, 180));
  window.visualViewport?.addEventListener('resize', resizeMap);

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); state.deferredPrompt = e; byId('installButton').hidden = false; });
  byId('installButton').addEventListener('click', async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    byId('installButton').hidden = true;
  });
}

function boot() {
  renderCategories(); renderRoutes(); renderPlaces(); bindEvents(); applyLanguage();
  const initial = location.hash.replace('#','');
  if (['home','routes','map','favorites'].includes(initial)) navigate(initial);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
boot();
