const tripDayMs = 86_400_000;
const tripTimeZone = 'Asia/Shanghai';
const tripCategoryLabels = { food: '美食', sights: '景点', shopping: '购物', events: '活动', personal: '个人地点' };
const tripStatusLabels = { upcoming: '待出行', ongoing: '旅行中', ended: '已结束' };
const tripCovers = {
  winter: ['trip-winter', '0%,-150.73%,100%,399.24%'],
  spring: ['trip-spring', '0%,-228.57%,103.24%,413.46%'],
  coast: ['trip-coast', '0%,-140.32%,100%,401.66%'],
};

function tripDateId(date) {
  return date.toISOString().slice(0, 10);
}

function tripToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en', { timeZone: tripTimeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(now);
  return ['year', 'month', 'day'].map(key => parts.find(part => part.type === key).value).join('-');
}

function tripDateRange(start, end) {
  const first = Date.parse(start);
  const last = Date.parse(end);
  const dates = [];
  for (let day = first; day <= last; day += tripDayMs) dates.push(tripDateId(new Date(day)));
  return dates;
}

function tripDayLabel(date) {
  return date.slice(5).replace('-', '.') + ' 周' + '日一二三四五六'[new Date(date).getUTCDay()];
}

function tripStop(id) {
  return { id, start: '', end: '' };
}

function tripExamples() {
  return [
    ['seoul-winter', '首尔四日游', '2027-01-12', '2027-01-15', 'winter', [
      ['asoto-bakery', 'fairy-rock'], ['bree-coffee'], ['seoul-forest'], ['benny-cake'],
    ]],
    ['seoul-spring', '首尔六日行', '2026-12-06', '2026-12-12', 'spring', [
      ['seongsu-chicken', 'gyukatsu'], ['seoul-forest', 'bree-coffee'], ['public-dowon', 'common-era'],
      ['winter-dodo', 'winter-howon'], ['lotte-world', 'aespa-taegeukdang'], ['winter-ballyeodom'], ['winter-calbee'],
    ]],
    ['seoul-coast', '首尔五日游', '2025-09-11', '2025-09-15', 'coast', [
      ['gopchang', 'bree-coffee'], ['benny-cake', 'breadworks'], ['aespa-silbiok', 'seoul-forest'],
      ['winter-shavu', 'winter-guri'], ['public-dowon', 'winter-dodo'],
    ]],
  ].map(([id, title, start, end, cover, itinerary]) => {
    const days = Object.fromEntries(tripDateRange(start, end).map((date, index) => [date, itinerary[index].map(tripStop)]));
    if (id === 'seoul-winter') {
      Object.assign(days[start][0], { start: '11:30', end: '13:00' });
      Object.assign(days[start][1], { start: '14:00', end: '16:00' });
    }
    return { id, title, start, end, cover, days };
  });
}

function mountTripPage(page, { favoriteCatalog, favoritePlaces, photo, icon, searchKey, replaceRoute, goBack }) {
  const find = selector => page.querySelector(selector);
  const listView = find('.trip-list-view');
  const list = find('.trip-list');
  const calendar = find('.trip-calendar');
  const calendarGrid = find('.trip-calendar-grid');
  const calendarConfirm = find('.trip-calendar-confirm');
  const calendarFeedback = find('.trip-calendar-feedback');
  const detail = find('.trip-detail');
  const detailScroll = find('.trip-detail-scroll');
  const dayTabs = find('.trip-day-tabs');
  const itinerary = find('.trip-itinerary');
  const expandedMap = find('.trip-expanded-map');
  const routeMap = mountPlaceMap(detail, { places: [], centerY: 266, artHeight: 797, routeMap: true });
  const mapGrip = find('.trip-detail-grip');
  const overlay = find('.trip-overlay');
  const dialog = find('.trip-dialog');
  const chooser = find('.trip-source-actions');
  const picker = find('.trip-place-picker');
  const searchForm = find('.trip-place-search');
  const queryInput = searchForm.elements.query;
  const manualForm = find('.trip-poi-form');
  const categories = find('.trip-place-categories');
  const filters = find('.trip-place-filters');
  const regionSelect = find('.trip-region');
  const artistSelect = find('.trip-artist');
  const results = find('.trip-picker-results');
  const pickerConfirm = find('.trip-picker-confirm');
  const editForm = find('.trip-stop-edit');
  const assistant = find('.trip-assistant');
  const chatLog = find('.trip-chat-log');
  const chatForm = find('.trip-chat-form');
  const settingsForm = find('.trip-settings-form');
  const dialogClose = find('.trip-dialog-close');
  const settingsSave = document.createElement('button');
  settingsSave.className = 'trip-dialog-save';
  settingsSave.type = 'button';
  settingsSave.textContent = '保存';
  settingsSave.hidden = true;
  dialogClose.after(settingsSave);
  const storageKey = 'k-pin:trips';
  const tripCatalog = new Map(favoriteCatalog);
  tripCatalog.set('asoto-bakery', {
    id: 'asoto-bakery', name: 'ASOTO BAKERY', category: 'food', image: 'trip-asoto',
    crop: '-13.33%,0%,133.33%,100%', address: '首尔特别市中区水标路10街19号', artist: 'SEVENTEEN、金玟庭',
    rating: '4.8', note: 'seventeen同款香肠面包',
  });
  tripCatalog.set('fairy-rock', {
    id: 'fairy-rock', name: '仙女岩海水浴场', category: 'sights', image: 'trip-fairy-rock',
    crop: '-31.04%,-164.56%,150.33%,328.42%', artist: '金玟庭', region: '仁川', note: 'wintermv拍摄地',
  });
  const pins = new Map(Object.values(mapArtistPins).flat().map(([id, , x, y]) => [id, [x, y]]));
  let trips = tripExamples();
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(stored)) trips = stored.filter(trip => trip && trip.days && /^\d{4}-\d{2}-\d{2}$/.test(trip.start) && /^\d{4}-\d{2}-\d{2}$/.test(trip.end));
  } catch { /* The prototype can keep changes in memory without storage. */ }
  for (const trip of trips) {
    for (const place of Object.values(trip.personal ?? {})) tripCatalog.set(place.id, place);
  }
  const chats = new Map();
  const poiCache = new Map();
  let activeRoute;
  let activeTrip;
  let activeDay = '';
  let month;
  let rangeStart = '';
  let rangeEnd = '';
  let editingDates = false;
  let addDay;
  let draft = new Set();
  let category = 'food';
  let editStopIndex;
  let listDay;
  let mapExpanded = false;
  let editingPeriodFromSettings = false;
  let periodDraft;
  let searchRequest;
  let poiResults = [];
  let poiStatus = '';
  let coverDraft = '';
  let coverLoad = 0;
  let coverBusy = false;

  function saveTrips() {
    try { localStorage.setItem(storageKey, JSON.stringify(trips)); } catch { /* Keep the current session usable. */ }
  }

  function escapeText(value) {
    const span = document.createElement('span');
    span.textContent = value ?? '';
    return span.innerHTML;
  }

  function view(name) {
    page.dataset.tripView = name;
    listView.hidden = name !== 'list';
    calendar.hidden = name !== 'calendar';
    detail.hidden = name !== 'detail';
  }

  function renderList() {
    const today = tripToday();
    listDay = today;
    list.innerHTML = trips.map(trip => {
      const status = today < trip.start ? 'upcoming' : today > trip.end ? 'ended' : 'ongoing';
      const days = tripDateRange(trip.start, trip.end);
      const count = days.reduce((total, date) => total + (trip.days[date]?.length ?? 0), 0);
      const [image, crop] = tripCovers[trip.cover] ?? tripCovers.winter;
      return `<button class="trip-card" type="button" data-route="trip/${trip.id}">
        ${validCover(trip.customCover) ? `<img class="photo cover" src="${trip.customCover}" alt="">` : photo(image, crop, { lazy: true })}
        <span class="trip-status" data-status="${status}">${icon('trip-status-' + status)}${tripStatusLabels[status]}</span>
        <span class="trip-card-copy">
          <span class="trip-card-name">${escapeText(trip.title)}</span><span class="trip-card-divider"></span>
          <span class="trip-card-metrics">
            <span>${trip.start.replaceAll('-', '/')}-${trip.end.replaceAll('-', '/')}<small>行程日期</small></span>
            <span>${days.length}天<small>用时</small></span><span>${count}个<small>地点</small></span>
          </span>
        </span>
      </button>`;
    }).join('');
  }

  function renderCalendar() {
    const year = month.getUTCFullYear();
    const index = month.getUTCMonth();
    find('.trip-calendar-month p').textContent = year + '年' + String(index + 1).padStart(2, '0') + '月';
    const days = new Date(Date.UTC(year, index + 1, 0)).getUTCDate();
    const dates = Array.from({ length: days }, (_, offset) => tripDateId(new Date(Date.UTC(year, index, offset + 1))));
    const end = rangeEnd || rangeStart;
    calendarGrid.innerHTML = '<span></span>'.repeat(month.getUTCDay()) + dates.map((date, offset) => {
      const selected = Boolean(rangeStart && date >= rangeStart && date <= end);
      const column = (offset + month.getUTCDay()) % 7;
      const segmentStart = selected && (date === rangeStart || column === 0 || offset === 0);
      const segmentEnd = selected && (date === end || column === 6 || offset === days - 1);
      return `<button type="button" class="trip-calendar-day" data-trip-date="${date}" aria-label="${date}" aria-pressed="${selected}"
        ${segmentStart ? 'data-segment-start' : ''} ${segmentEnd ? 'data-segment-end' : ''}
        ${selected && (date === rangeStart || date === end) ? 'data-endpoint' : ''}>${offset + 1}</button>`;
    }).join('');
    calendarConfirm.disabled = !rangeStart;
  }

  function openCalendar(edit = false) {
    editingDates = edit;
    const period = editingPeriodFromSettings ? periodDraft : activeTrip;
    rangeStart = edit ? period.start : '';
    rangeEnd = edit ? period.end : '';
    const initial = rangeStart || tripToday();
    month = new Date(initial.slice(0, 7) + '-01T00:00:00Z');
    calendarFeedback.textContent = '';
    view('calendar');
    renderCalendar();
  }

  calendar.addEventListener('click', event => {
    const move = event.target.closest('[data-trip-month]');
    const choice = event.target.closest('[data-trip-date]');
    if (move) {
      month.setUTCMonth(month.getUTCMonth() + Number(move.dataset.tripMonth));
      renderCalendar();
    } else if (choice) {
      const date = choice.dataset.tripDate;
      if (!rangeStart || rangeEnd) {
        rangeStart = date;
        rangeEnd = '';
      } else if (date < rangeStart) {
        rangeEnd = rangeStart;
        rangeStart = date;
      } else {
        rangeEnd = date;
      }
      calendarFeedback.textContent = '';
      renderCalendar();
      calendarGrid.querySelector(`[data-trip-date="${date}"]`).focus({ preventScroll: true });
    }
  });
  find('.trip-calendar-close').addEventListener('click', () => {
    if (editingDates) {
      view('detail');
      if (editingPeriodFromSettings) restoreSettings();
    }
    else goBack();
  });

  calendarConfirm.addEventListener('click', () => {
    if (!rangeStart) return;
    const end = rangeEnd || rangeStart;
    const dates = tripDateRange(rangeStart, end);
    if (editingDates) {
      const outside = Object.entries(activeTrip.days).some(([date, stops]) => stops.length && (date < rangeStart || date > end));
      if (outside) {
        calendarFeedback.textContent = '所选日期会漏掉已安排地点的日期，请扩大日期范围。';
        return;
      }
      if (editingPeriodFromSettings) {
        periodDraft = { start: rangeStart, end };
        view('detail');
        restoreSettings();
        return;
      }
      activeTrip.days = Object.fromEntries(dates.map(date => [date, activeTrip.days[date] ?? []]));
      activeTrip.start = rangeStart;
      activeTrip.end = end;
      if (!dates.includes(activeDay)) activeDay = '';
      saveTrips();
      view('detail');
      renderDetail(true);
      return;
    }
    const count = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'][dates.length] || dates.length;
    const id = globalThis.crypto?.randomUUID?.() ?? 'trip-' + Date.now();
    trips.unshift({
      id, start: rangeStart, end, title: '首尔' + count + '日游', cover: 'winter',
      days: Object.fromEntries(dates.map(date => [date, []])),
    });
    saveTrips();
    replaceRoute('trip/' + id);
  });

  function dayStops(date) {
    return (activeTrip.days[date] ?? []).filter(stop => tripCatalog.has(stop.id));
  }

  function stopMarkup(stop, index) {
    const place = tripCatalog.get(stop.id);
    const time = [stop.start, stop.end].filter(Boolean).join(' – ');
    return `<li class="trip-stop">
      <span class="trip-stop-photo">${place.image ? photo(place.image, place.crop, { lazy: true }) : place.category === 'personal' ? '<span class="bree-pin bree-pin--personal"></span>' : ''}</span>
      <div><span class="trip-stop-category">${tripCategoryLabels[place.category]}</span>
        <span class="trip-stop-name">${index + 1}.${escapeText(place.name)}</span>
        <div class="trip-stop-info">
          <span class="trip-stop-time">${time ? escapeText(time) : '添加时间'}</span>
          <span class="trip-stop-note">备注：${escapeText(stop.note ?? '')}</span>
          <button type="button" data-trip-edit-stop="${index}" aria-label="添加时间和文字备注">${icon('trip-edit')}</button>
        </div>
      </div>
    </li>`;
  }

  function renderItinerary(dates) {
    if (activeDay) {
      const stops = dayStops(activeDay);
      const overnight = previousLodging(activeDay);
      itinerary.innerHTML = `<section class="trip-day-detail">
        <h2>${tripDayLabel(activeDay)}</h2>
        ${overnight ? `<p class="trip-overnight-start">起点 ${escapeText(tripCatalog.get(overnight.id).name)}</p>` : ''}
        <ol class="trip-stops">${stops.map(stopMarkup).join('')}</ol>
        <button class="trip-add-stop" type="button" data-trip-add-stop="${activeDay}">${icon('trip-place-plus')}添加</button>
      </section>`;
      return;
    }
    itinerary.innerHTML = dates.map(date => {
      const stops = dayStops(date);
      return `<section class="trip-day-card">
        <div class="trip-day-row">
          <button type="button" data-trip-day="${date}">${tripDayLabel(date)}</button>
          <button type="button" data-trip-add-stop="${date}" aria-label="${tripDayLabel(date)}添加地点">${icon('trip-day-plus')}</button>
        </div>
        ${stops.length ? `<ol class="trip-overview-places">${stops.map(stop => `<li>${escapeText(tripCatalog.get(stop.id).name)}</li>`).join('')}</ol>` : '<p>待添加</p>'}
      </section>`;
    }).join('');
  }

  function previousLodging(date) {
    if (!activeTrip.lodging || date === activeTrip.start) return undefined;
    const previous = tripDateId(new Date(Date.parse(date) - tripDayMs));
    const stop = dayStops(previous).at(-1);
    const place = tripCatalog.get(stop?.id);
    return place?.lodging || /酒店|旅馆|住宿|民宿|hotel|hostel/i.test(place?.name ?? '') ? stop : undefined;
  }

  function tripPoint(place, index) {
    const reference = { 'asoto-bakery': [162, 365], 'fairy-rock': [80, 272], 'bree-coffee': [55, 445], 'seoul-forest': [114, 445], 'benny-cake': [36, 379] };
    const prior = pins.get(place.id);
    const [x, y] = reference[place.id] ?? (prior ? [prior[0], Math.min(455, prior[1] * .85)] : [90 + (index % 4) * 65, 190 + ((index * 73) % 235)]);
    if (Number.isFinite(place.latitude) && Number.isFinite(place.longitude)) return { x, y, world: breeProjectPosition(place.latitude, place.longitude) };
    const centers = { 东京: [35.619, 139.751], 济州: [33.48, 126.55], 京畿道: [37.58, 127.15], 冲绳: [26.22, 127.69], 仁川: [37.44, 126.42] };
    const center = breeProjectPosition(...(centers[placeRegion(place)] ?? [37.56, 126.99]));
    return { x, y, world: { x: center.x + (x - 201) * 3, y: center.y + (y - 265) * 3 } };
  }

  function renderRoute(stops) {
    const indices = new Map();
    const points = [];
    let world = false;
    let preview = false;
    const sequence = stops.map((stop, index) => {
      if (!indices.has(stop.id)) {
        const place = tripCatalog.get(stop.id);
        world ||= place.category === 'personal';
        preview ||= place.category !== 'personal';
        const orders = [];
        indices.set(stop.id, points.length);
        points.push({
          ...tripPoint(place, index), name: place.name, type: place.category, iconOnly: true, orders,
          onClick() {
            find('.trip-pin-category').textContent = tripCategoryLabels[place.category];
            find('.trip-pin-sheet h3').textContent = place.name;
            find('.trip-pin-address').textContent = place.address ?? '';
            find('.trip-pin-order').textContent = '行程站点 ' + orders.join('、');
            showOverlay('pin');
          },
        });
      }
      const markerIndex = indices.get(stop.id);
      points[markerIndex].orders.push(index + 1);
      return markerIndex;
    });
    find('.trip-map-caption').hidden = !preview;
    routeMap.setPlaces(points, { sequence, world });
  }

  function setMapExpanded(expanded) {
    mapExpanded = expanded;
    detail.toggleAttribute('data-map-expanded', expanded);
    expandedMap.hidden = !expanded;
    mapGrip.setAttribute('aria-label', expanded ? '查看行程详情' : '查看行程地图');
    mapGrip.setAttribute('aria-expanded', String(expanded));
    detailScroll.scrollTop = 0;
    if (expanded) routeMap.render();
  }

  function renderDetail(resetScroll = false) {
    const dates = tripDateRange(activeTrip.start, activeTrip.end);
    const tabOffset = dayTabs.scrollLeft;
    detail.dataset.view = activeDay ? 'day' : 'overview';
    detail.querySelector('h1').textContent = activeTrip.title;
    find('.trip-detail-dates span').textContent = [activeTrip.start, activeTrip.end].map(date => date.slice(5).replace('-', '.')).join('-') + ` ${dates.length}天${dates.length - 1}晚`;
    dayTabs.innerHTML = `<button type="button" data-trip-day="" ${!activeDay ? 'aria-current="true"' : ''}>总览</button>
      ${dates.map(date => `<button type="button" data-trip-day="${date}" ${date === activeDay ? 'aria-current="true"' : ''}>${tripDayLabel(date)}</button>`).join('')}
      <button class="trip-extend" type="button" aria-label="调整行程日期">${icon('trip-day-plus')}</button>`;
    dayTabs.scrollLeft = tabOffset;
    renderItinerary(dates);
    const start = activeDay && previousLodging(activeDay);
    renderRoute(activeDay ? [...(start ? [start] : []), ...dayStops(activeDay)] : dates.flatMap(dayStops));
    if (resetScroll) detailScroll.scrollTop = 0;
  }

  function showOverlay(mode) {
    if (mode !== 'search') searchRequest?.abort();
    const titles = { source: '添加地点', saved: '从收藏夹添加', search: '搜索个人地点', manual: '手动标点', edit: '地点备注',
      share: '分享行程', settings: '计划设置', delete: '删除旅行', pin: '行程地点', assistant: 'AI 助手' };
    overlay.hidden = false;
    detail.inert = true;
    dialog.dataset.mode = mode;
    find('#trip-dialog-title').textContent = titles[mode];
    find('.trip-dialog-back').hidden = !['saved', 'search', 'manual'].includes(mode);
    const fullScreen = mode === 'assistant' || mode === 'settings';
    dialogClose.querySelector('img').src = 'assets/' + (fullScreen ? 'trip-' + (mode === 'assistant' ? 'chat' : 'settings') + '-back.svg' : 'map-picker-close.svg');
    dialogClose.setAttribute('aria-label', fullScreen ? '返回行程' : '关闭');
    settingsSave.hidden = mode !== 'settings';
    chooser.hidden = mode !== 'source';
    picker.hidden = mode !== 'saved' && mode !== 'search';
    editForm.hidden = mode !== 'edit';
    manualForm.hidden = mode !== 'manual';
    find('.trip-share-panel').hidden = mode !== 'share';
    settingsForm.hidden = mode !== 'settings';
    find('.trip-delete-confirm').hidden = mode !== 'delete';
    find('.trip-pin-sheet').hidden = mode !== 'pin';
    assistant.hidden = mode !== 'assistant';
    dialog.focus({ preventScroll: true });
  }

  function closeOverlay() {
    searchRequest?.abort();
    overlay.hidden = true;
    detail.inert = false;
  }

  function placeRegion(place) {
    const address = place.address ?? '';
    return place.region ?? address.match(/首尔|京畿道|济州|冲绳|仁川/)?.[0] ?? (/tokyo|东京/i.test(address) ? '东京' : '地区未标注');
  }

  function placeArtists(place) {
    return (place.artist ?? '').split(/[、,，/]/).map(name => name.trim()).filter(Boolean)
      .map(name => /^(金冬天|金旼炡|winter)$/i.test(name) ? '金玟庭' : name);
  }

  function sourcePlaces() {
    if (dialog.dataset.mode === 'saved') return [...favoritePlaces].map(id => tripCatalog.get(id)).filter(Boolean);
    return poiResults;
  }

  function setOptions(select, label, values) {
    select.replaceChildren(new Option(label, ''), ...[...new Set(values)].sort((a, b) => a.localeCompare(b, 'zh-CN')).map(value => new Option(value, value)));
  }

  function renderPicker(resetScroll = false) {
    const saved = dialog.dataset.mode === 'saved';
    const alreadyAdded = new Set(dayStops(addDay).map(stop => stop.id));
    categories.innerHTML = saved ? Object.entries(tripCategoryLabels).filter(([key]) => key !== 'personal').map(([key, label]) =>
      `<button type="button" data-trip-category="${key}" aria-pressed="${key === category}">${label}</button>`).join('') : '';
    const filtered = sourcePlaces().filter(place => {
      if (!saved) return true;
      if (category && place.category !== category) return false;
      if (regionSelect.value && placeRegion(place) !== regionSelect.value) return false;
      return !artistSelect.value || placeArtists(place).includes(artistSelect.value);
    });
    results.innerHTML = filtered.map(place => `<button class="trip-picker-card" type="button" data-trip-pick="${place.id}" aria-pressed="${draft.has(place.id)}" ${alreadyAdded.has(place.id) ? 'disabled' : ''}>
      ${saved ? `<span class="trip-picker-photo">${place.image ? photo(place.image, place.crop, { lazy: true }) : ''}</span>` : '<span class="trip-personal-badge"><span class="bree-pin bree-pin--personal"></span></span>'}
      <span class="trip-picker-copy">
        <span>${escapeText(place.name)}</span>
        ${place.address ? `<span class="trip-picker-address">${escapeText(place.address)}</span>` : ''}
        ${place.rating ? `<span class="trip-picker-rating">${place.rating}分</span>` : ''}
        <span class="trip-picker-tags">${placeArtists(place).map(artist => `<span>${escapeText(artist)}</span>`).join('')}</span>
        ${alreadyAdded.has(place.id) ? '<span class="trip-picker-meta">已在当天行程中</span>' : ''}
      </span>
    </button>`).join('');
    find('.trip-picker-end').textContent = saved ? filtered.length ? '-没有更多了-' : '没有符合条件的收藏地点' : poiStatus;
    pickerConfirm.disabled = !draft.size;
    pickerConfirm.textContent = draft.size ? '确认(' + draft.size + ')' : '确认';
    if (resetScroll) find('.trip-picker-scroll').scrollTop = 0;
  }

  function openPicker(mode) {
    showOverlay(mode);
    const saved = mode === 'saved';
    searchForm.hidden = saved;
    find('.trip-poi-tools').hidden = saved;
    categories.hidden = !saved;
    filters.hidden = !saved;
    category = saved ? 'food' : '';
    const available = sourcePlaces();
    setOptions(regionSelect, '全部地区', available.map(placeRegion));
    setOptions(artistSelect, '艺人', available.flatMap(placeArtists));
    renderPicker(true);
  }

  function personalPlace(id, name, address, latitude, longitude, lodging = false) {
    return { id, name, address, latitude, longitude, lodging, category: 'personal' };
  }

  function parsePoi(feature) {
    const properties = feature?.properties;
    const [longitude, latitude] = feature?.geometry?.coordinates ?? [];
    const name = properties?.name ?? properties?.street ?? properties?.city;
    if (typeof name !== 'string' || !name.trim() || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
    const identifier = properties.osm_type && Number.isSafeInteger(properties.osm_id)
      ? String(properties.osm_type).replace(/[^a-z]/gi, '') + properties.osm_id
      : longitude.toFixed(6) + '_' + latitude.toFixed(6);
    const street = [properties.street, properties.housenumber].filter(Boolean).join(' ');
    const address = [...new Set([street, properties.district, properties.city, properties.state, properties.country].filter(value => typeof value === 'string' && value && value !== name))].join(' · ');
    return personalPlace('poi-' + identifier, name.slice(0, 100), address.slice(0, 250), latitude, longitude,
      /hotel|hostel|guest_house|motel/.test(properties.osm_value ?? ''));
  }

  function showPoiResults(places, status, source = 'osm') {
    poiResults = places;
    poiStatus = status;
    const credit = find('.trip-poi-tools a');
    const wiki = source === 'wiki';
    credit.textContent = wiki ? '地点资料：维基百科' : '© OpenStreetMap';
    credit.href = wiki ? 'https://www.wikipedia.org/' : 'https://www.openstreetmap.org/copyright';
    for (const place of places) tripCatalog.set(place.id, place);
    renderPicker(true);
  }

  async function lookupWikiPlaces(term, signal) {
    const language = /[가-힣]/.test(term) ? 'ko' : /\p{Script=Han}/u.test(term) ? 'zh' : 'en';
    const endpoint = new URL('https://' + language + '.wikipedia.org/w/api.php');
    endpoint.search = new URLSearchParams({
      action: 'query', format: 'json', origin: '*', generator: 'search', gsrsearch: term, gsrlimit: '12', prop: 'coordinates',
    });
    const response = await fetch(endpoint, { signal, credentials: 'omit' });
    if (!response.ok) throw new Error('Supplementary place search unavailable');
    const data = await response.json();
    return Object.values(data.query?.pages ?? {}).sort((a, b) => a.index - b.index).flatMap(page => {
      const point = page.coordinates?.find(coordinate => coordinate.globe === 'earth');
      if (!point || typeof page.title !== 'string' || !Number.isFinite(point.lat) || !Number.isFinite(point.lon)) return [];
      return [personalPlace('poi-wiki-' + language + '-' + page.pageid, page.title, point.lat.toFixed(5) + ', ' + point.lon.toFixed(5), point.lat, point.lon)];
    });
  }

  async function lookupPlaces(term, signal) {
    const endpoint = new URL('https://photon.komoot.io/api/');
    endpoint.search = new URLSearchParams({ q: term, lat: '37.56', lon: '126.98', zoom: '10', limit: '12' });
    let osmResponded = false;
    try {
      const response = await fetch(endpoint, { signal: AbortSignal.any([signal, AbortSignal.timeout(4500)]), credentials: 'omit' });
      if (!response.ok) throw new Error('POI request failed');
      const data = await response.json();
      const places = [...new Map((data.features ?? []).map(parsePoi).filter(Boolean).map(place => [place.id, place])).values()];
      if (places.length) return { places, source: 'osm' };
      osmResponded = true;
    } catch (error) {
      if (signal.aborted) throw error;
    }
    const places = await lookupWikiPlaces(term, AbortSignal.any([signal, AbortSignal.timeout(8000)]));
    return { places, source: 'wiki', limited: !osmResponded };
  }

  searchForm.addEventListener('submit', async event => {
    event.preventDefault();
    const term = queryInput.value.trim();
    if (!term) return;
    searchRequest?.abort();
    const key = searchKey(term);
    const request = new AbortController();
    searchRequest = request;
    showPoiResults([], '正在搜索地图地点…');
    try {
      const result = poiCache.get(key) ?? await lookupPlaces(term, request.signal);
      if (searchRequest !== request || request.signal.aborted) return;
      const { places, source, limited } = result;
      if (places.length && !limited) poiCache.set(key, result);
      const status = places.length ? limited ? '主地图搜索暂不可用，以下是补充地标。' : ''
        : limited ? '主地图搜索暂不可用，可换个地名或手动标点。' : '未找到地点，可换个名称或加上城市。';
      showPoiResults(places, status, source);
    } catch {
      if (searchRequest === request && !request.signal.aborted) {
        showPoiResults([], '地图搜索暂不可用，可重试或手动标点。');
      }
    }
  });
  manualForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = manualForm.elements.placeName.value.trim();
    if (!name) return;
    const latitude = Number(manualForm.elements.latitude.value);
    const longitude = Number(manualForm.elements.longitude.value);
    const unique = globalThis.crypto?.randomUUID?.() ?? Date.now();
    const place = personalPlace('poi-manual-' + unique, name, latitude.toFixed(5) + ', ' + longitude.toFixed(5), latitude, longitude);
    draft.add(place.id);
    openPicker('search');
    showPoiResults([place, ...poiResults], '');
    manualForm.reset();
  });

  function validCover(value) {
    return typeof value === 'string' && /^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(value);
  }

  function renderSettingsCover() {
    const image = find('.trip-cover-preview');
    image.hidden = !validCover(coverDraft);
    if (!image.hidden) image.src = coverDraft;
  }

  function restoreSettings() {
    editingPeriodFromSettings = false;
    find('.trip-settings-period > span').textContent = [periodDraft.start, periodDraft.end].map(date => date.slice(5).replace('-', '.')).join(' - ');
    showOverlay('settings');
  }

  function openSettings() {
    coverLoad++;
    coverBusy = false;
    settingsForm.reset();
    settingsForm.elements.title.value = activeTrip.title;
    settingsForm.elements.privacy.value = activeTrip.privacy ?? 'private';
    settingsForm.elements.transport.value = activeTrip.transport ?? '步行';
    periodDraft = { start: activeTrip.start, end: activeTrip.end };
    find('.trip-settings-lodging').setAttribute('aria-checked', String(Boolean(activeTrip.lodging)));
    find('.trip-settings-feedback').textContent = '';
    coverDraft = activeTrip.customCover ?? '';
    settingsSave.disabled = false;
    renderSettingsCover();
    restoreSettings();
  }

  find('.trip-custom-cover input').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    const request = ++coverLoad;
    coverBusy = true;
    settingsSave.disabled = true;
    let image;
    try {
      image = await createImageBitmap(file);
      if (request !== coverLoad) return;
      const scale = Math.min(1, 960 / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext('2d');
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      coverDraft = canvas.toDataURL('image/jpeg', .82);
      find('.trip-settings-feedback').textContent = '';
      renderSettingsCover();
    } catch {
      if (request === coverLoad) find('.trip-settings-feedback').textContent = '无法读取图片，请换一张。';
    } finally {
      image?.close();
      if (request === coverLoad) {
        coverBusy = false;
        settingsSave.disabled = false;
      }
    }
  });
  settingsSave.addEventListener('click', () => settingsForm.requestSubmit());
  settingsForm.addEventListener('submit', event => {
    event.preventDefault();
    if (coverBusy) return;
    const title = settingsForm.elements.title.value.trim();
    if (!title) {
      settingsForm.elements.title.focus();
      return;
    }
    Object.assign(activeTrip, { title, customCover: coverDraft, privacy: settingsForm.elements.privacy.value,
      transport: settingsForm.elements.transport.value, lodging: find('.trip-settings-lodging').getAttribute('aria-checked') === 'true',
      ...periodDraft });
    const dates = tripDateRange(activeTrip.start, activeTrip.end);
    activeTrip.days = Object.fromEntries(dates.map(date => [date, activeTrip.days[date] ?? []]));
    if (!dates.includes(activeDay)) activeDay = '';
    saveTrips();
    closeOverlay();
    renderDetail();
  });

  function shareLink() {
    const url = new URL(location.href);
    if (activeTrip.privacy !== 'link') {
      url.hash = 'trip/' + activeTrip.id;
      return url.href;
    }
    const { id, title, start, end, cover, days, personal, transport, lodging } = activeTrip;
    const data = new TextEncoder().encode(JSON.stringify({ id, title, start, end, cover, days, personal, transport, lodging }));
    let binary = '';
    for (const byte of data) binary += String.fromCharCode(byte);
    url.hash = 'trip/shared/' + btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    return url.href;
  }

  function readSharedTrip(route) {
    try {
      const encoded = route.slice('trip/shared/'.length);
      if (!/^[a-z0-9_-]{1,180000}$/i.test(encoded)) return null;
      const binary = atob(encoded.replaceAll('-', '+').replaceAll('_', '/'));
      const data = JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, character => character.charCodeAt(0))));
      const validDate = date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date));
      if (!validDate(data.start) || !validDate(data.end) || data.end < data.start || Date.parse(data.end) - Date.parse(data.start) > 366 * tripDayMs) return null;
      const id = 'shared-' + (globalThis.crypto?.randomUUID?.() ?? Date.now());
      const personal = {};
      for (const place of Object.values(data.personal ?? {})) {
        if (!/^poi-[a-z0-9_.-]{1,90}$/i.test(place?.id) || typeof place.name !== 'string' || !Number.isFinite(place.latitude) || !Number.isFinite(place.longitude)) continue;
        if (Math.abs(place.latitude) > 85 || Math.abs(place.longitude) > 180) continue;
        const clean = personalPlace(place.id, place.name.slice(0, 100), String(place.address ?? '').slice(0, 250), place.latitude, place.longitude, Boolean(place.lodging));
        personal[clean.id] = clean;
        tripCatalog.set(clean.id, clean);
      }
      const days = Object.fromEntries(tripDateRange(data.start, data.end).map(date => {
        const stops = Array.isArray(data.days?.[date]) ? data.days[date] : [];
        const time = value => /^\d{2}:\d{2}$/.test(value) ? value : '';
        return [date, stops.filter(stop => tripCatalog.has(stop?.id)).slice(0, 100)
          .map(stop => ({ id: stop.id, start: time(stop.start), end: time(stop.end), note: String(stop.note ?? '').slice(0, 500) }))];
      }));
      return { id, title: String(data.title ?? '分享的行程').slice(0, 36), start: data.start, end: data.end, cover: Object.hasOwn(tripCovers, data.cover) ? data.cover : 'winter', days, personal,
        transport: ['步行', '公共交通', '驾车'].includes(data.transport) ? data.transport : '步行', lodging: Boolean(data.lodging) };
    } catch {
      return null;
    }
  }

  async function shareTrip(channel) {
    const link = shareLink();
    const title = activeTrip.title;
    const shared = activeTrip.privacy === 'link';
    const status = find('.trip-share-status');
    const input = find('.trip-share-link');
    input.value = link;
    const platform = channel === 'wechat' ? '微信' : 'QQ';
    if (shared && channel !== 'copy' && location.protocol !== 'file:' && navigator.canShare?.({ title, url: link })) {
      try {
        await navigator.share({ title, url: link });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    let copied = false;
    try {
      await navigator.clipboard.writeText(link);
      copied = true;
    } catch {
      input.hidden = false;
      input.select();
      copied = document.execCommand('copy');
    }
    status.textContent = copied ? channel === 'copy' ? '已复制链接' : '已复制链接，可到' + platform + '粘贴发送' : '请选择并复制链接';
    if (!shared) status.textContent += '。当前仅自己可见，可在设置中改为持链接可见。';
    else if (location.protocol === 'file:') status.textContent += '。跨设备打开需要部署原型页面。';
  }

  function timeAndPlaces(date) {
    const stops = dayStops(date);
    if (!stops.length) return tripDayLabel(date) + '还没有添加地点。';
    return tripDayLabel(date) + '\n' + stops.map((stop, index) => {
      const time = [stop.start, stop.end].filter(Boolean).join('–');
      return (index + 1) + '. ' + tripCatalog.get(stop.id).name + (time ? ' ' + time : '');
    }).join('\n');
  }

  function answerQuestion(question) {
    const dates = tripDateRange(activeTrip.start, activeTrip.end);
    const matchedDate = dates.find(date => {
      const [, month, day] = date.split('-').map(Number);
      return question.includes(date) || question.includes(month + '月' + day + '日')
        || question.includes(date.slice(5).replace('-', '.'));
    });
    const dayIndex = question.match(/第\s*([1-9]\d*|[一二三四五六七八九十])\s*[天日]/);
    const ordinal = dayIndex ? Number(dayIndex[1]) || '一二三四五六七八九十'.indexOf(dayIndex[1]) + 1 : 0;
    if (ordinal) return dates[ordinal - 1] ? timeAndPlaces(dates[ordinal - 1]) : '这个行程只有' + dates.length + '天。';
    if (matchedDate) return timeAndPlaces(matchedDate);
    if (/今天|明天/.test(question)) {
      const today = tripToday();
      const day = question.includes('明天') ? tripDateId(new Date(Date.parse(today) + tripDayMs)) : today;
      if (dates.includes(day)) return timeAndPlaces(day);
      return day + '不在这次行程日期内。此次行程为' + activeTrip.start + '至' + activeTrip.end + '。';
    }
    const stops = dates.flatMap(dayStops);
    const mentioned = stops.find(stop => searchKey(question).includes(searchKey(tripCatalog.get(stop.id).name)));
    if (mentioned) {
      const date = dates.find(day => dayStops(day).includes(mentioned));
      const place = tripCatalog.get(mentioned.id);
      return place.name + '安排在' + tripDayLabel(date) + '。' + [mentioned.start, mentioned.end].filter(Boolean).join('–') + (place.address ? '\n' + place.address : '');
    }
    if (!stops.length) return '这趟行程为' + activeTrip.start + '至' + activeTrip.end + '，还没有添加地点。';
    if (/路线|顺序|几点|概括|安排|行程|推荐/.test(question)) {
      return activeTrip.title + '，共' + dates.length + '天、' + stops.length + '站。\n' + dates.map(timeAndPlaces).join('\n\n');
    }
    return '我可以根据这趟行程回答日期、地点和顺序。试试问「第1天有什么安排？」或「帮我概括行程」。';
  }

  function renderChat() {
    const messages = chats.get(activeTrip.id) ?? [];
    chatLog.replaceChildren(...messages.map(([author, message]) => {
      const bubble = document.createElement('p');
      bubble.dataset.author = author;
      bubble.textContent = message;
      return bubble;
    }));
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function ask(question) {
    const text = question.trim();
    if (!text) return;
    chats.get(activeTrip.id).push(['user', text], ['assistant', answerQuestion(text)]);
    renderChat();
  }

  function suggestRoute() {
    const dates = activeDay ? [activeDay] : tripDateRange(activeTrip.start, activeTrip.end);
    const suggestions = dates.flatMap(date => {
      const stops = dayStops(date);
      if (stops.length < 2) return [];
      const points = stops.map((stop, index) => ({ stop, ...tripPoint(tripCatalog.get(stop.id), index).world }));
      const ordered = [points.shift()];
      while (points.length) {
        const previous = ordered.at(-1);
        points.sort((a, b) => Math.hypot(previous.x - a.x, previous.y - a.y) - Math.hypot(previous.x - b.x, previous.y - b.y));
        ordered.push(points.shift());
      }
      return [tripDayLabel(date) + ' ' + ordered.map(({ stop }) => tripCatalog.get(stop.id).name).join(' → ')];
    });
    return suggestions.length ? '按点位距离给出的顺序建议，交通偏好为' + (activeTrip.transport ?? '步行') + '。\n' +
      suggestions.join('\n') + '\n有固定时段的地点请以你的备注时间为准。' : '当天至少需要两个地点才能建议访问顺序。';
  }

  async function handleAssistantAction(action, label) {
    const chat = chats.get(activeTrip.id);
    chat.push(['user', label]);
    if (action === 'route') {
      chat.push(['assistant', suggestRoute()]);
    } else if (action === 'translate') {
      chat.push(['assistant', '请选择要翻译的照片。']);
      find('.trip-chat-photo').click();
    } else if (action === 'currency') {
      const reply = ['assistant', '正在查询韩元兑人民币的最新参考汇率…'];
      chat.push(reply);
      renderChat();
      try {
        const response = await fetch('https://api.frankfurter.dev/v2/rates?base=KRW&quotes=CNY', { signal: AbortSignal.timeout(10000), credentials: 'omit' });
        if (!response.ok) throw new Error('Rates unavailable');
        const entries = await response.json();
        const rate = entries.find(entry => entry.quote === 'CNY');
        if (!Number.isFinite(rate?.rate)) throw new Error('Rate unavailable');
        reply[1] = '以 ' + rate.date + ' 的参考汇率计算，10,000 韩元约合 ' + (rate.rate * 10000).toFixed(2) + ' 元人民币。\n数据来源：Frankfurter。';
      } catch {
        reply[1] = '暂时无法取得参考汇率，请稍后重试。';
      }
    }
    if (chats.get(activeTrip?.id) === chat && !assistant.hidden) renderChat();
  }

  find('.trip-chat-photo').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    const chat = chats.get(activeTrip.id);
    const reply = ['assistant', '正在识别照片文字…'];
    chat.push(['user', file.name], reply);
    renderChat();
    let bitmap;
    try {
      if (!('TextDetector' in window)) {
        reply[1] = '当前浏览器未提供照片文字识别。';
        return;
      }
      bitmap = await createImageBitmap(file);
      const lines = await new TextDetector().detect(bitmap);
      const text = lines.map(line => line.rawValue).filter(Boolean).join('\n');
      if (!text) {
        reply[1] = '这张照片未识别出清晰文字。';
        return;
      }
      if ('Translator' in window) {
        const pair = { sourceLanguage: /[가-힣]/.test(text) ? 'ko' : 'en', targetLanguage: 'zh' };
        if (await Translator.availability(pair) === 'available') {
          const translator = await Translator.create(pair);
          try { reply[1] = await translator.translate(text); } finally { translator.destroy(); }
          return;
        }
      }
      reply[1] = '识别文字：\n' + text + '\n当前浏览器未启用该语言的翻译。';
    } catch {
      reply[1] = '无法处理这张照片，请换一张清晰的图片。';
    } finally {
      bitmap?.close();
      event.target.value = '';
      if (chats.get(activeTrip?.id) === chat && !assistant.hidden) renderChat();
    }
  });

  function pullMap(distance) {
    if (!mapExpanded && detailScroll.scrollTop <= 1 && distance > 28) setMapExpanded(true);
    else if (mapExpanded && distance < -28) setMapExpanded(false);
  }

  let wheelPull = 0;
  let lastWheel = 0;
  detailScroll.addEventListener('wheel', event => {
    const direction = mapExpanded ? 1 : -1;
    if (detailScroll.scrollTop > 1 || event.ctrlKey || event.deltaY * direction <= Math.abs(event.deltaX)) {
      wheelPull = 0;
      return;
    }
    if (event.timeStamp - lastWheel > 170) wheelPull = 0;
    lastWheel = event.timeStamp;
    wheelPull += event.deltaY * (event.deltaMode === 1 ? 16 : 1);
    if (Math.abs(wheelPull) > 28) {
      event.preventDefault();
      pullMap(-wheelPull);
      wheelPull = 0;
    }
  }, { passive: false });
  let touchPull;
  detailScroll.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || detailScroll.scrollTop > 1) return;
    const touch = event.touches[0];
    touchPull = { x: touch.clientX, y: touch.clientY, distance: 0 };
  }, { passive: true });
  detailScroll.addEventListener('touchmove', event => {
    if (!touchPull || event.touches.length !== 1) return;
    const { clientX, clientY } = event.touches[0];
    const distance = clientY - touchPull.y;
    touchPull.distance = Math.abs(distance) > Math.abs(clientX - touchPull.x) ? distance : 0;
    if ((mapExpanded ? touchPull.distance < -10 : touchPull.distance > 10) && event.cancelable) event.preventDefault();
  }, { passive: false });
  detailScroll.addEventListener('touchend', () => {
    if (touchPull) pullMap(touchPull.distance);
    touchPull = undefined;
  });
  detailScroll.addEventListener('touchcancel', () => { touchPull = undefined; });
  let mousePull;
  let draggedGrip = false;
  mapGrip.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    draggedGrip = false;
    mousePull = event.clientY;
    mapGrip.setPointerCapture(event.pointerId);
  });
  mapGrip.addEventListener('pointerup', event => {
    if (mousePull === undefined) return;
    const distance = event.clientY - mousePull;
    mousePull = undefined;
    draggedGrip = Math.abs(distance) > 28;
    if (draggedGrip) pullMap(distance);
  });
  mapGrip.addEventListener('pointercancel', () => { mousePull = undefined; draggedGrip = false; });

  detail.addEventListener('click', event => {
    const day = event.target.closest('[data-trip-day]');
    const add = event.target.closest('[data-trip-add-stop]');
    const edit = event.target.closest('[data-trip-edit-stop]');
    if (day) {
      activeDay = day.dataset.tripDay;
      renderDetail(true);
    } else if (add) {
      addDay = add.dataset.tripAddStop;
      draft = new Set();
      queryInput.value = '';
      poiResults = [];
      poiStatus = '输入地名、店名或地址后搜索。';
      showOverlay('source');
    } else if (edit) {
      editStopIndex = Number(edit.dataset.tripEditStop);
      const stop = dayStops(activeDay)[editStopIndex];
      editForm.elements.start.value = stop.start;
      editForm.elements.end.value = stop.end;
      editForm.elements.note.value = stop.note ?? '';
      find('.trip-edit-feedback').textContent = '';
      showOverlay('edit');
    } else if (event.target.closest('.trip-detail-dates, .trip-extend')) {
      editingPeriodFromSettings = false;
      openCalendar(true);
    } else if (event.target.closest('.trip-detail-grip')) {
      if (draggedGrip && event.detail) {
        draggedGrip = false;
        return;
      }
      setMapExpanded(!mapExpanded);
    } else if (event.target.closest('.trip-share-open')) {
      find('.trip-share-status').textContent = '';
      find('.trip-share-link').hidden = true;
      showOverlay('share');
    } else if (event.target.closest('.trip-settings')) {
      openSettings();
    } else if (event.target.closest('.trip-ai-open')) {
      if (!chats.has(activeTrip.id)) chats.set(activeTrip.id, []);
      showOverlay('assistant');
      renderChat();
    }
  });
  overlay.addEventListener('click', event => {
    const source = event.target.closest('[data-trip-source]');
    const type = event.target.closest('[data-trip-category]');
    const pick = event.target.closest('[data-trip-pick]');
    const share = event.target.closest('[data-trip-share]');
    const assistantAction = event.target.closest('[data-trip-chat]');
    if (event.target === overlay || event.target.closest('.trip-dialog-close')) closeOverlay();
    else if (event.target.closest('.trip-dialog-back')) {
      if (dialog.dataset.mode === 'manual') openPicker('search');
      else showOverlay('source');
    }
    else if (source) openPicker(source.dataset.tripSource);
    else if (event.target.closest('.trip-poi-manual')) showOverlay('manual');
    else if (share) shareTrip(share.dataset.tripShare);
    else if (event.target.closest('.trip-settings-lodging')) {
      const toggle = find('.trip-settings-lodging');
      toggle.setAttribute('aria-checked', String(toggle.getAttribute('aria-checked') !== 'true'));
    } else if (event.target.closest('.trip-settings-period')) {
      editingPeriodFromSettings = true;
      closeOverlay();
      openCalendar(true);
    } else if (event.target.closest('.trip-settings-delete')) {
      showOverlay('delete');
    } else if (event.target.closest('.trip-delete-cancel')) {
      restoreSettings();
    } else if (event.target.closest('.trip-delete-accept')) {
      trips = trips.filter(trip => trip !== activeTrip);
      saveTrips();
      closeOverlay();
      replaceRoute('trip');
    }
    else if (type) {
      category = type.dataset.tripCategory;
      renderPicker(true);
    } else if (pick && !pick.disabled) {
      const id = pick.dataset.tripPick;
      if (draft.has(id)) draft.delete(id);
      else draft.add(id);
      renderPicker();
      results.querySelector(`[data-trip-pick="${id}"]`).focus({ preventScroll: true });
    } else if (assistantAction) {
      handleAssistantAction(assistantAction.dataset.tripChat, assistantAction.textContent.trim());
    }
  });
  overlay.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeOverlay();
    }
  });
  filters.addEventListener('change', () => renderPicker(true));
  pickerConfirm.addEventListener('click', () => {
    if (!draft.size) return;
    activeTrip.days[addDay] ??= [];
    activeTrip.personal ??= {};
    for (const id of draft) {
      const place = tripCatalog.get(id);
      if (place?.category === 'personal') activeTrip.personal[id] = place;
    }
    activeTrip.days[addDay].push(...[...draft].map(tripStop));
    saveTrips();
    closeOverlay();
    activeDay = addDay;
    setMapExpanded(false);
    renderDetail(true);
  });
  editForm.addEventListener('submit', event => {
    event.preventDefault();
    const start = editForm.elements.start.value;
    const end = editForm.elements.end.value;
    if (start && end && end < start) {
      find('.trip-edit-feedback').textContent = '结束时间需要晚于开始时间。';
      return;
    }
    const stop = dayStops(activeDay)[editStopIndex];
    Object.assign(stop, { start, end, note: editForm.elements.note.value.trim() });
    saveTrips();
    closeOverlay();
    renderDetail();
  });
  find('.trip-stop-remove').addEventListener('click', () => {
    const stop = dayStops(activeDay)[editStopIndex];
    activeTrip.days[activeDay] = activeTrip.days[activeDay].filter(item => item !== stop);
    saveTrips();
    closeOverlay();
    renderDetail();
  });
  chatForm.addEventListener('submit', event => {
    event.preventDefault();
    ask(chatForm.elements.question.value);
    chatForm.reset();
  });
  function refreshStatus() {
    if (!document.hidden && !page.hidden && page.dataset.tripView === 'list' && listDay !== tripToday()) renderList();
  }
  window.addEventListener('focus', refreshStatus);
  document.addEventListener('visibilitychange', refreshStatus);
  setInterval(refreshStatus, 60_000);

  return {
    handles(route) {
      return route === 'trip/calendar' || route.startsWith('trip/shared/') || trips.some(trip => route === 'trip/' + trip.id);
    },
    show(route) {
      if (route === activeRoute) return;
      activeRoute = route;
      closeOverlay();
      setMapExpanded(false);
      if (route === 'trip') {
        view('list');
        renderList();
      } else if (route === 'trip/calendar') {
        editingPeriodFromSettings = false;
        openCalendar();
      } else if (route.startsWith('trip/shared/')) {
        const shared = readSharedTrip(route);
        if (shared) {
          trips.unshift(shared);
          saveTrips();
        }
        replaceRoute(shared ? 'trip/' + shared.id : 'trip');
      } else {
        activeTrip = trips.find(trip => route === 'trip/' + trip.id);
        activeDay = '';
        view('detail');
        renderDetail(true);
      }
    },
    leave() {
      closeOverlay();
      setMapExpanded(false);
      activeRoute = undefined;
    },
  };
}
