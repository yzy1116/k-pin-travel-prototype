const breeMapPlaces = [
  { name: 'Bree coffee', type: 'food', x: 157, y: 340, featured: true },
  { name: 'BENNY CAKE', type: 'food', x: 244, y: 181 },
  { name: 'ASOTO BAKERY', type: 'food', x: 309, y: 300 },
  { name: '圣水洞烤鸡店', type: 'food', x: 347, y: 418 },
  { type: 'food', x: 59, y: 467 },
  { type: 'food', x: 252, y: 532 },
  { name: '首尔林', type: 'sights', x: 65, y: 226 },
  { name: '乐天世界', type: 'sights', x: 283, y: 437 },
  { type: 'sights', x: 181, y: 90 },
  { name: 'Rora James竖琴师首尔商店', type: 'shopping', x: 249, y: 229 },
  { name: 'common era', type: 'shopping', x: 36, y: 301 },
  { name: 'breadworks TENNOZ', type: 'shopping', x: 171, y: 477 },
  { name: '明洞乐天巨屏曲面', type: 'events', x: 97, y: 151 },
  { type: 'events', x: 319, y: 516 },
];

const breeTileZoom = 15;
const breeTileSize = 256;
const breeWorldSize = breeTileSize * 2 ** breeTileZoom;

function breeProjectPosition(latitude, longitude) {
  const radians = Math.max(-85.051129, Math.min(85.051129, latitude)) * Math.PI / 180;
  return {
    x: (longitude + 180) * breeWorldSize / 360,
    y: (0.5 - Math.asinh(Math.tan(radians)) / (2 * Math.PI)) * breeWorldSize,
  };
}

function mountPlaceMap(page, { places = breeMapPlaces, centerY = 501 / 2, artHeight = 684, routeMap = false } = {}) {
  const map = page.querySelector('.bree-map');
  const viewport = map.querySelector('.bree-map-viewport');
  const artwork = map.querySelector('.bree-map-art');
  const tiles = map.querySelector('.bree-map-tiles');
  const credit = map.querySelector('.bree-map-credit');
  const position = map.querySelector('.bree-map-position');
  const locate = map.querySelector('.bree-map-locate');
  const message = map.querySelector('.bree-map-message');
  const filters = [...map.querySelectorAll('[data-map-filter]')];
  const markerLayer = map.querySelector('.bree-map-markers');
  const routeLine = routeMap ? map.querySelector('.trip-map-lines') : null;
  const preview = { x: 201, y: centerY, scale: 1 };
  let camera = { ...preview };
  let userPoint;
  let selected = '';
  let noticeTimer;
  let locationRequest = 0;
  let markers = [];
  let useWorld = false;
  let fitPending = false;
  let routeSequence = [];
  let dragged = false;
  const pointers = new Map();
  const visibleTiles = new Map();

  function setPlaces(nextPlaces, options = {}) {
    useWorld = Boolean(options.world);
    fitPending = routeMap;
    routeSequence = options.sequence ?? [];
    markers = nextPlaces.map(place => {
      const marker = document.createElement(place.route || place.onClick ? 'button' : 'span');
      marker.className = 'bree-map-marker';
      marker.dataset.type = place.type;
      marker.classList.toggle('bree-map-marker--featured', Boolean(place.featured));
      if (place.route || place.onClick) {
        marker.type = 'button';
        if (place.route) marker.dataset.route = place.route;
        if (place.onClick) marker.addEventListener('click', place.onClick);
        marker.setAttribute('aria-label', place.name);
      }
      const pin = document.createElement('span');
      pin.className = 'bree-pin bree-pin--' + place.type;
      marker.append(pin);
      if (place.name && !place.iconOnly) {
        const label = document.createElement('span');
        label.textContent = place.name;
        marker.append(label);
      }
      return { ...place, marker };
    });
    markerLayer.replaceChildren(...markers.map(place => place.marker));
    resetPreview();
    render();
  }

  function resetPreview() {
    locationRequest++;
    locate.disabled = false;
    userPoint = undefined;
    camera = { ...preview };
    if (routeMap) fitPending = true;
    showMessage('');
  }

  function showMessage(text, temporary = true) {
    clearTimeout(noticeTimer);
    message.textContent = text;
    message.hidden = !text;
    if (text && temporary) noticeTimer = setTimeout(() => { message.hidden = true; }, 3300);
  }

  function screenPoint(point) {
    return {
      x: viewport.clientWidth / 2 + (point.x - camera.x) * camera.scale,
      y: centerY + (point.y - camera.y) * camera.scale,
    };
  }

  function setPoint(element, point) {
    const { x, y } = screenPoint(point);
    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
  }

  function drawTiles() {
    const zoom = routeMap ? Math.max(1, Math.min(19, Math.round(breeTileZoom + Math.log2(camera.scale)))) : breeTileZoom;
    const tileCount = 2 ** zoom;
    const unit = breeWorldSize / tileCount;
    const halfWidth = viewport.clientWidth / (2 * camera.scale);
    const startX = Math.floor((camera.x - halfWidth) / unit);
    const endX = Math.floor((camera.x + halfWidth) / unit);
    const startY = Math.max(0, Math.floor((camera.y - centerY / camera.scale) / unit));
    const endY = Math.min(tileCount - 1, Math.floor((camera.y + (viewport.clientHeight - centerY) / camera.scale) / unit));
    const nextTiles = new Set();
    for (let y = startY; y <= endY; y++) {
      for (let x = startX; x <= endX; x++) {
        const key = `${zoom}/${x}/${y}`;
        nextTiles.add(key);
        if (!visibleTiles.has(key)) {
          const img = document.createElement('img');
          const wrappedX = ((x % tileCount) + tileCount) % tileCount;
          img.alt = '';
          img.draggable = false;
          img.addEventListener('error', () => {
            if (img.isConnected) showMessage(useWorld ? '在线底图暂不可用，仍可查看已添加点位' : '已定位，在线底图暂不可用');
          });
          img.src = `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${y}.png`;
          tiles.append(img);
          visibleTiles.set(key, img);
        }
        const img = visibleTiles.get(key);
        const corner = screenPoint({ x: x * unit, y: y * unit });
        img.style.transform = `translate(${corner.x}px, ${corner.y}px) scale(${camera.scale * unit / breeTileSize})`;
      }
    }
    for (const [key, img] of visibleTiles) {
      if (nextTiles.has(key)) continue;
      img.remove();
      visibleTiles.delete(key);
    }
  }

  function render() {
    if (!viewport.clientWidth) return;
    const live = Boolean(userPoint || useWorld);
    if (fitPending) {
      fitPending = false;
      if (markers.length) {
        const points = markers.map(place => live ? place.world : place);
        const xs = points.map(point => point.x);
        const ys = points.map(point => point.y);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);
        if (live) camera = {
          x: (minX + maxX) / 2, y: (minY + maxY) / 2,
          scale: Math.max(1 / 8192, Math.min(1.3, (viewport.clientWidth - 72) / Math.max(1, maxX - minX), (viewport.clientHeight - 155) / Math.max(1, maxY - minY))),
        };
        else camera.y = Math.max(centerY, Math.min(artHeight - viewport.clientHeight + centerY, maxY - 455 + centerY));
      }
    }
    artwork.hidden = live;
    tiles.hidden = !live;
    credit.hidden = !live;
    markerLayer.hidden = live && !routeMap;
    viewport.classList.toggle('bree-map-viewport--live', live);
    locate.setAttribute('aria-pressed', String(Boolean(userPoint)));
    position.setAttribute('aria-label', live ? '你的位置' : '地图示意位置');
    position.hidden = routeMap ? !userPoint : !live && Boolean(selected);
    if (live) {
      drawTiles();
    } else {
      const origin = screenPoint({ x: 0, y: 0 });
      artwork.style.transform = `translate(${origin.x}px, ${origin.y}px) scale(${camera.scale})`;
    }
    if (!live || routeMap) {
      for (const place of markers) {
        place.marker.hidden = Boolean(selected && place.type !== selected);
        setPoint(place.marker, live ? place.world : place);
      }
    }
    if (routeLine) {
      const path = [];
      for (let index = 1; index < routeSequence.length; index++) {
        const a = markers[routeSequence[index - 1]];
        const b = markers[routeSequence[index]];
        if (!a || !b || (selected && (a.type !== selected || b.type !== selected))) continue;
        const start = screenPoint(live ? a.world : a);
        const end = screenPoint(live ? b.world : b);
        path.push(`M${start.x},${start.y} L${end.x},${end.y}`);
      }
      routeLine.setAttribute('d', path.join(' '));
    }
    setPoint(position, userPoint ?? { x: 201, y: 393 });
  }

  function changeCamera(x, y, scale) {
    if (!userPoint && !useWorld) {
      const halfWidth = viewport.clientWidth / (2 * scale);
      x = Math.max(halfWidth, Math.min(402 - halfWidth, x));
      y = Math.max(centerY / scale, Math.min(artHeight - (viewport.clientHeight - centerY) / scale, y));
    }
    camera.x = x;
    camera.y = y;
    camera.scale = scale;
    render();
  }

  function moveAt(from, to, ratio = 1) {
    const minimum = routeMap && (userPoint || useWorld) ? 1 / 8192 : userPoint ? 0.7 : 1;
    const scale = Math.max(minimum, Math.min(3.5, camera.scale * ratio));
    const centerX = viewport.clientWidth / 2;
    const x = camera.x + (from.x - centerX) / camera.scale - (to.x - centerX) / scale;
    const y = camera.y + (from.y - centerY) / camera.scale - (to.y - centerY) / scale;
    changeCamera(x, y, scale);
  }

  function eventPoint(event) {
    const rect = viewport.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * viewport.clientWidth / rect.width,
      y: (event.clientY - rect.top) * viewport.clientHeight / rect.height,
    };
  }

  function gesture() {
    const [first, second] = pointers.values();
    if (!second) return { ...first, distance: 1 };
    return {
      x: (first.x + second.x) / 2,
      y: (first.y + second.y) / 2,
      distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
    };
  }

  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    if (!pointers.size) dragged = false;
    pointers.set(event.pointerId, eventPoint(event));
    if (pointers.size === 2) {
      dragged = true;
      for (const id of pointers.keys()) viewport.setPointerCapture(id);
    }
  });
  viewport.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    const point = eventPoint(event);
    if (!dragged) {
      const start = pointers.get(event.pointerId);
      if (Math.hypot(point.x - start.x, point.y - start.y) < 5) return;
      dragged = true;
      viewport.setPointerCapture(event.pointerId);
    }
    const from = gesture();
    pointers.set(event.pointerId, point);
    const to = gesture();
    moveAt(from, to, to.distance / from.distance);
  });
  for (const eventName of ['pointerup', 'pointercancel']) {
    viewport.addEventListener(eventName, event => pointers.delete(event.pointerId));
  }
  viewport.addEventListener('lostpointercapture', event => {
    if (event.target === viewport) pointers.delete(event.pointerId);
  });
  viewport.addEventListener('pointerleave', event => {
    if (!viewport.hasPointerCapture(event.pointerId) && event.pointerType === 'mouse') pointers.delete(event.pointerId);
  });
  viewport.addEventListener('click', event => {
    if (!dragged || !event.detail) return;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });
  viewport.addEventListener('wheel', event => {
    if (!event.deltaY) return;
    event.preventDefault();
    const point = eventPoint(event);
    moveAt(point, point, event.deltaY < 0 ? 1.18 : 1 / 1.18);
  }, { passive: false });
  map.addEventListener('keydown', event => {
    if (event.target !== map) return;
    const directions = { ArrowLeft: [-36, 0], ArrowRight: [36, 0], ArrowUp: [0, -36], ArrowDown: [0, 36] };
    const direction = directions[event.key];
    if (direction) changeCamera(camera.x + direction[0] / camera.scale, camera.y + direction[1] / camera.scale, camera.scale);
    else if (event.key === '+' || event.key === '=') changeCamera(camera.x, camera.y, Math.min(3.5, camera.scale * 1.2));
    else if (event.key === '-') {
      const point = { x: viewport.clientWidth / 2, y: centerY };
      moveAt(point, point, 1 / 1.2);
    }
    else return;
    event.preventDefault();
  });

  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const type = filter.dataset.mapFilter;
      selected = type === selected ? '' : type;
      if (!routeMap) resetPreview();
      for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.mapFilter === selected));
      render();
    });
  }

  locate.addEventListener('click', () => {
    if (!navigator.geolocation || !window.isSecureContext) {
      showMessage('当前环境无法定位，请在支持定位的浏览器中打开');
      return;
    }
    locate.disabled = true;
    const request = ++locationRequest;
    showMessage('正在定位…', false);
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (request !== locationRequest) return;
      locate.disabled = false;
      if (!viewport.clientWidth) {
        showMessage('');
        return;
      }
      userPoint = breeProjectPosition(coords.latitude, coords.longitude);
      selected = '';
      for (const filter of filters) filter.setAttribute('aria-pressed', 'false');
      camera = { ...userPoint, scale: 1 };
      fitPending = false;
      render();
      showMessage('已定位到当前位置');
    }, error => {
      if (request !== locationRequest) return;
      locate.disabled = false;
      showMessage(error.code === 1 ? '请在浏览器中允许位置权限' : '暂时无法获取当前位置，请重试');
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
  });

  setPlaces(places);
  return { render, setPlaces };
}

function enableBreePhotoDragging(track) {
  let drag;
  let suppressClick = false;
  track.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || track.scrollWidth <= track.clientWidth) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, offset: track.scrollLeft, moved: false };
  });
  track.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || !event.buttons) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
      drag.moved = true;
      track.classList.add('dragging');
      track.setPointerCapture(event.pointerId);
    }
    const scale = track.getBoundingClientRect().width / track.offsetWidth;
    track.scrollLeft = drag.offset - dx / scale;
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    suppressClick = drag.moved;
    drag = undefined;
    track.classList.remove('dragging');
  }
  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) track.addEventListener(eventName, release);
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('click', event => {
    if (!suppressClick || !event.detail) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });
}

function mountBreePhotoViewer(page) {
  const viewer = page.querySelector('.bree-photo-viewer');
  const track = viewer.querySelector('.bree-viewer-track');
  const close = viewer.querySelector('.bree-viewer-close');
  const previous = viewer.querySelector('.bree-viewer-previous');
  const next = viewer.querySelector('.bree-viewer-next');
  const count = viewer.querySelector('.bree-viewer-count');
  let opener;
  let currentIndex = 0;

  function updateIndex(index) {
    currentIndex = index;
    const total = track.children.length;
    count.textContent = `${index + 1} / ${total}`;
    previous.disabled = index === 0;
    next.disabled = index === total - 1;
  }

  function goTo(index, smooth = true) {
    index = Math.max(0, Math.min(index, track.children.length - 1));
    updateIndex(index);
    const animate = smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: index * track.clientWidth, behavior: animate ? 'smooth' : 'instant' });
  }

  track.addEventListener('scroll', () => {
    if (!viewer.open || !track.clientWidth) return;
    const index = Math.max(0, Math.min(Math.round(track.scrollLeft / track.clientWidth), track.children.length - 1));
    if (index !== currentIndex) updateIndex(index);
  }, { passive: true });
  previous.addEventListener('click', () => goTo(currentIndex - 1));
  next.addEventListener('click', () => goTo(currentIndex + 1));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (!event.target.closest('button, .bree-viewer-count, .bree-viewer-slide img')) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    goTo(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  viewer.addEventListener('close', () => {
    track.replaceChildren();
    if (opener?.getClientRects().length) opener.focus({ preventScroll: true });
    opener = undefined;
  });

  for (const gallery of page.querySelectorAll('[data-bree-photos]')) {
    if (gallery.classList.contains('horizontal')) enableBreePhotoDragging(gallery);
    gallery.addEventListener('click', event => {
      const thumbnail = event.target.closest('[data-bree-photo]');
      if (!thumbnail || viewer.open) return;
      const thumbnails = [...gallery.querySelectorAll('[data-bree-photo]')];
      track.replaceChildren(...thumbnails.map(button => {
        const slide = document.createElement('div');
        const image = document.createElement('img');
        image.src = button.querySelector('img').getAttribute('src');
        image.alt = button.dataset.breePhoto;
        image.draggable = false;
        slide.className = 'bree-viewer-slide';
        slide.append(image);
        return slide;
      }));
      opener = thumbnail;
      viewer.showModal();
      goTo(thumbnails.indexOf(thumbnail), false);
    });
  }
  enableBreePhotoDragging(track);
  return () => { if (viewer.open) viewer.close(); };
}

function mountBreeDetails(page, { photo, routes }) {
  const overview = page.querySelector('.bree-overview');
  const detail = page.querySelector('.bree-detail');
  const summary = page.querySelector('.bree-summary');
  const open = page.querySelector('.bree-summary-title');
  const checkin = page.querySelector('.bree-checkin');
  const checkinLabel = checkin.querySelector('.bree-checkin-label');
  const tabs = [...detail.querySelectorAll('[data-bree-section]')];
  const indexBar = detail.querySelector('.bree-detail-tabs');
  const detailHeader = detail.querySelector('.bree-detail-header');
  const sections = tabs.map(tab => detail.querySelector(`#${tab.dataset.breeSection}`));
  const mapView = mountPlaceMap(page);
  const visit = { image: 'popular-bree', name: '金玟庭到访照片', crop: '0%,-3.6%,100%,133.96%' };
  const dog = { image: 'bree-photo-dog-original', name: '店内小狗', crop: '0%,-14.82%,100%,131.92%' };
  const heroPhotos = [visit, dog, { image: 'bree-photo-table', name: 'Bree coffee 餐桌', crop: '-0.09%,-33.44%,100.18%,133.52%' }];
  const menuItems = [
    { name: '草莓帕芙洛娃', price: 20, image: 'bree-menu-strawberry-original', crop: '-0.04%,-7.25%,100.07%,116.67%', featured: true },
    { name: '蓝莓帕芙洛娃', price: 23, image: 'bree-menu-blueberry-original', crop: '-0.1%,-21.01%,100.21%,132.61%' },
    { name: '新鲜水果酸奶', price: 18, image: 'bree-menu-drinks-original', crop: '0%,-15.34%,116.67%,151.69%' },
  ];
  const counter = { image: 'bree-review-counter-original', name: '面包柜台' };
  const interior = { image: 'bree-review-interior-original', name: '店内橱窗' };
  const display = { image: 'bree-review-display-original', name: '店内陈列' };
  const reviewPhotos = [counter, interior, { ...display, crop: '-0.1%,0%,116.03%,100%' }];
  const photoGrid = [
    { image: 'bree-grid-register-original', name: '店内收银台', crop: '-0.14%,-30.83%,100.28%,132.5%' },
    { ...counter, crop: '0%,-0.41%,101.67%,100.82%' },
    { image: 'popular-breadworks', name: '甜品照片', crop: '0%,-9.27%,100%,133.33%' },
    { ...interior, crop: '-0.84%,0%,100.84%,100%' },
    { image: 'bree-grid-bread-original', name: '面包架', crop: '-0.2%,-12.68%,100.41%,133.82%' },
    { ...display, crop: '-0.1%,0%,118%,100.85%' },
    visit,
    { image: 'bree-grid-front-original', name: '咖啡店外景', crop: '-0.2%,-27.95%,100.41%,133.82%' },
    visit,
  ];
  const storageKey = 'k-pin:bree-coffee:checked-in';
  let checkedIn = false;
  try { checkedIn = localStorage.getItem(storageKey) === 'true'; } catch { /* Storage is optional in a local preview. */ }

  function renderCheckin() {
    checkin.setAttribute('aria-pressed', String(checkedIn));
    checkinLabel.textContent = checkedIn ? '已打卡' : '打卡';
  }

  checkin.addEventListener('click', () => {
    checkedIn = !checkedIn;
    try { localStorage.setItem(storageKey, String(checkedIn)); } catch { /* Keep the page state when storage is unavailable. */ }
    renderCheckin();
  });
  renderCheckin();

  function thumbnails(items, itemClass) {
    return items.map(item => `
      <button class="${itemClass}" type="button" data-bree-photo="${item.name}" aria-label="放大查看${item.name}">${photo(item.image, item.crop, { lazy: true })}</button>
    `).join('');
  }
  for (const gallery of page.querySelectorAll('.bree-gallery')) gallery.innerHTML = thumbnails(heroPhotos, 'bree-gallery-item');
  detail.querySelector('.bree-source-photos').innerHTML = thumbnails([visit, dog], 'bree-source-photo');
  detail.querySelector('.bree-review-photos').innerHTML = thumbnails(reviewPhotos, 'bree-review-photo');
  detail.querySelector('.bree-photo-grid').innerHTML = thumbnails(photoGrid, 'bree-grid-photo');
  detail.querySelector('.bree-menu-track').innerHTML = menuItems.map(item => `
    <div class="bree-menu-item">
      ${thumbnails([item], 'bree-menu-photo')}
      ${item.featured ? '<span class="bree-menu-badge">同款</span>' : ''}
      <span>${item.name}</span><span>￥${item.price}</span>
    </div>
  `).join('');
  const closePhotoPreview = mountBreePhotoViewer(page);
  for (const entry of page.querySelectorAll('[data-route][data-title]')) routes.set(entry.dataset.route, entry.dataset.title);

  function selectTab(tab) {
    tabs.forEach(button => {
      if (button === tab) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }

  function syncDetailScroll() {
    if (detail.hidden || !page.hasAttribute('data-expanded')) return;
    const top = detail.scrollTop;
    const headerHeight = detailHeader.offsetHeight;
    const statusHeight = parseFloat(getComputedStyle(indexBar).top);
    page.toggleAttribute('data-index-pinned', top >= headerHeight - statusHeight - 1);
    const line = top + statusHeight + indexBar.offsetHeight + 2;
    const atEnd = top > 0 && top + detail.clientHeight >= detail.scrollHeight - 2;
    const section = atEnd ? tabs.length - 1 : sections.findLastIndex(item => headerHeight + item.offsetTop <= line);
    selectTab(tabs[Math.max(0, section)]);
  }

  let detailTransition;
  let wheelPull = 0;
  let lastPull = 0;
  let touchPull;
  function transitionDetail(expanded, animate) {
    detailTransition?.cancel();
    if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      detail.hidden = !expanded;
      overview.hidden = expanded;
      return;
    }
    const start = { transform: 'translateY(120px)', opacity: 0 };
    const end = { transform: 'translateY(0)', opacity: 1 };
    const animation = detail.animate(expanded ? [start, end] : [end, start], {
      duration: expanded ? 340 : 240,
      easing: 'cubic-bezier(.22,.72,.25,1)',
    });
    detailTransition = animation;
    animation.onfinish = () => {
      detail.hidden = !expanded;
      overview.hidden = expanded;
      detailTransition = undefined;
    };
  }

  function showOverview(focus = false) {
    overview.hidden = false;
    overview.inert = false;
    detail.inert = true;
    delete page.dataset.expanded;
    page.removeAttribute('data-index-pinned');
    mapView.render();
    transitionDetail(false, focus && !detail.hidden);
    if (focus) open.focus({ preventScroll: true });
  }

  function showDetail() {
    if (page.dataset.expanded) return;
    detail.hidden = false;
    detail.inert = false;
    overview.inert = true;
    page.dataset.expanded = 'true';
    wheelPull = 0;
    touchPull = undefined;
    detail.scrollTop = 0;
    syncDetailScroll();
    transitionDetail(true, true);
    detail.focus({ preventScroll: true });
  }

  detail.addEventListener('scroll', syncDetailScroll, { passive: true });
  detail.addEventListener('wheel', event => {
    if (detail.scrollTop > 1 || event.deltaY >= 0 || Math.abs(event.deltaX) >= -event.deltaY || event.ctrlKey) {
      wheelPull = 0;
      return;
    }
    if (event.timeStamp - lastPull > 160) wheelPull = 0;
    lastPull = event.timeStamp;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? detail.clientHeight : 1;
    wheelPull -= event.deltaY * unit;
    if (wheelPull >= 28) {
      event.preventDefault();
      showOverview(true);
    }
  }, { passive: false });

  detail.addEventListener('touchstart', event => {
    const touch = event.touches[0];
    touchPull = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY, distance: 0 } : undefined;
  }, { passive: true });
  detail.addEventListener('touchmove', event => {
    if (!touchPull) return;
    const { clientX: x, clientY: y } = event.touches[0];
    if (detail.scrollTop > 1) {
      touchPull = { x, y, distance: 0 };
      return;
    }
    const down = y - touchPull.y;
    touchPull.distance = down > Math.abs(x - touchPull.x) ? down : 0;
    if (touchPull.distance > 10 && event.cancelable) event.preventDefault();
  }, { passive: false });
  detail.addEventListener('touchend', () => {
    if (touchPull?.distance >= 28 && detail.scrollTop <= 1) showOverview(true);
    touchPull = undefined;
  }, { passive: true });
  detail.addEventListener('touchcancel', () => { touchPull = undefined; }, { passive: true });

  open.addEventListener('click', showDetail);
  summary.querySelector('.bree-summary-grip').addEventListener('click', showDetail);
  for (const back of detail.querySelectorAll('.bree-collapse')) {
    back.addEventListener('click', () => showOverview(true));
  }
  summary.addEventListener('wheel', event => {
    if (event.deltaY < 12 || Math.abs(event.deltaX) > event.deltaY) return;
    event.preventDefault();
    showDetail();
  }, { passive: false });
  let swipe;
  let swiped = false;
  summary.addEventListener('pointerdown', event => {
    swiped = false;
    if (event.pointerType === 'touch') swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  summary.addEventListener('pointerup', event => {
    if (swipe?.id !== event.pointerId) return;
    const rise = swipe.y - event.clientY;
    if (rise > 28 && rise > Math.abs(swipe.x - event.clientX)) {
      swiped = true;
      showDetail();
    }
    swipe = undefined;
  });
  summary.addEventListener('pointercancel', () => { swipe = undefined; });
  summary.addEventListener('click', event => {
    if (!swiped || !event.detail) return;
    swiped = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => {
      selectTab(tab);
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      sections[index].scrollIntoView({ behavior, block: 'start' });
    });
  }
  return { showOverview, renderMap: mapView.render, closePhotoPreview };
}
