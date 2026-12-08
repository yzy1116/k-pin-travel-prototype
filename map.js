const mapArtistGroups = {
  boys: [
    ['tws', 'TWS', 'artist-tws'],
    ['seventeen', 'SEVENTEEN', 'artist-seventeen', ['SVT', '赛文婷']],
    ['bts', 'BTS', 'map-bts', ['防弹少年团']],
    ['enhypen', 'ENHYPEN', 'map-enhypen'],
    ['evan', 'EVAN', 'artist-evan'],
    ['txt', 'TXT', 'map-txt', ['Tomorrow X Together']],
    ['stray-kids', 'Stray Kids', 'map-stray-kids', ['SKZ']],
    ['riize', 'RIIZE', 'map-riize'],
    ['exo', 'EXO', 'map-exo'],
    ['boynextdoor', 'BOYNEXTDOOR', 'map-boynextdoor', ['BND'], 'BOYNEXT...'],
    ['treasure', 'TREASURE', 'map-treasure'],
    ['cortis', 'CORTIS', 'map-cortis'],
    ['big-bang', 'BIG BANG', 'map-big-bang'],
    ['zb1', 'ZB1', 'map-zb1', ['ZEROBASEONE']],
    ['nct-127', 'NCT 127', 'map-nct-127'],
    ['nct-wish', 'NCT wish', 'map-nct-wish'],
  ],
  girls: [
    ['ive', 'IVE', 'map-ive'],
    ['blackpink', 'BLACK PINK', 'map-blackpink'],
    ['twice', 'TWICE', 'map-twice'],
    ['itzy', 'ITZY', 'map-itzy'],
    ['aespa', 'aespa', 'artist-aespa'],
    ['idle', 'i-dle', 'map-idle', ['(G)I-DLE', 'GIDLE']],
    ['newjeans', 'NewJeans', 'map-newjeans'],
    ['red-velvet', 'Red Velvet', 'map-red-velvet'],
    ['le-sserafim', 'LE SSERAFIM', 'map-le-sserafim'],
    ['illit', 'ILLIT', 'map-illit'],
    ['babymonster', 'BABYMONSTER', 'map-babymonster', [], 'BABYMON...'],
    ['nmixx', 'NMIXX', 'map-nmixx'],
  ],
};

const mapArtistMembers = {
  tws: [
    ['shinyu', '申惟', 'map-shinyu', ['Shinyu', '신유']],
    ['dohoon', '金道勋', 'artist-dohoon', ['Dohoon', '도훈']],
    ['youngjae', '崔英宰', 'map-youngjae', ['Youngjae', '영재']],
    ['hanjin', '韩振', 'map-hanjin', ['Hanjin', '한진']],
    ['jihoon', '韩志薰', 'map-jihoon', ['Jihoon', '韩志勋', '지훈']],
    ['kyungmin', '李炅潣', 'map-kyungmin', ['Kyungmin', '炅潣', '경민']],
  ],
  aespa: [
    ['karina', '柳智敏', 'winter-related-karina', ['Karina', '카리나']],
    ['giselle', '吉赛尔', 'winter-related-giselle', ['Giselle', '内永枝利', '지젤']],
    ['winter', '金玟庭', 'artist-winter', ['Winter', '金冬天', '金旼炡', '윈터']],
    ['ningning', '宁艺卓', 'winter-related-ningning', ['Ningning', '닝닝']],
  ],
  bts: [['taehyung', '金泰亨', 'search-taehyung', ['Taehyung', 'V']]],
  ive: [
    ['gaeul', '金秋天', 'search-gaeul', ['Gaeul']],
    ['jiwon', '金志垣', 'search-jiwon', ['Liz']],
  ],
  blackpink: [['jisoo', '金智秀', 'search-jisoo', ['Jisoo']]],
  cortis: [['juhoon', '金主训', 'search-juhoon', ['Juhoon']]],
};

const mapWinterPins = [
  ['heaven-sense', 'sights', 181, 90, '圣水洞Heaven Sense'],
  ['bree-coffee', 'food', 244, 181, 'Bree coffee'],
  ['event/winter-flight', 'events', 175, 205],
  ['rora-james', 'shopping', 249, 229, 'Rora James竖琴师首尔商店'],
  ['benny-cake', 'food', 299, 253, 'BENNY CAKE'],
  ['seoul-forest', 'sights', 90, 293, '首尔林'],
  ['asoto-bakery', 'food', 157, 340, 'ASOTO BAKERY'],
  ['common-era', 'shopping', 51, 350, 'common era'],
  ['journey-into-dreaming', 'events', 93, 375],
  ['seongsu-chicken', 'food', 347, 418, '圣水洞烤鸡店'],
  ['lotte-world', 'sights', 283, 437, '乐天世界'],
  ['gyukatsu', 'food', 59, 467, '日式炸牛排店'],
  ['breadworks', 'shopping', 171, 477, 'breadworks TENNOZ'],
  ['public-dowon', 'food', 252, 532, 'Public Dowon'],
  ['event/winter-plaza', 'events', 103, 572],
];
const mapTwsPins = [
  ['seongsu-chicken', 'food', 347, 418],
  ['gyeonggi-duck', 'food', 156, 340],
  ['gyukatsu', 'food', 59, 467],
];
const mapAespaPins = [
  ['aespa-silbiok', 'food', 347, 418],
  ['aespa-taegeukdang', 'food', 283, 437],
  ['aespa-school', 'food', 90, 545],
];
const mapArtistPins = {
  winter: mapWinterPins,
  tws: mapTwsPins,
  dohoon: [mapTwsPins[0], mapTwsPins[2]],
  shinyu: mapTwsPins.slice(1),
  aespa: mapAespaPins,
  karina: [mapAespaPins[1]],
  seventeen: [
    ['gopchang', 'food', 103, 572],
    ['common-era', 'shopping', 51, 350],
    ['lotte-world', 'sights', 283, 437],
    ['public-dowon', 'food', 252, 532],
    ['journey-into-dreaming', 'events', 93, 375],
  ],
  evan: [['event-next', 'events', 175, 205, 'EVAN FAN LIVE ‘EVERLASTING’']],
};
const mapCategoryLabels = { food: '美食', sights: '景点', shopping: '购物', events: '活动' };

function mountMapPage(page, { routes, favoriteCatalog, favoritePlaces, otherPlaces, photo, searchKey, matchesSearch }) {
  const artById = new Map();
  const groupsByCategory = {};
  const bordered = new Set(['stray-kids', 'treasure', 'big-bang', 'twice', 'aespa', 'babymonster']);
  for (const [category, rows] of Object.entries(mapArtistGroups)) {
    groupsByCategory[category] = rows.map(([id, name, image, aliases, label]) => {
      const group = { id, name, image, aliases, label, category, group: true };
      artById.set(id, group);
      group.members = (mapArtistMembers[id] ?? []).map(([id, name, image, aliases]) => {
        const member = { id, name, image, aliases, category };
        artById.set(id, member);
        return member;
      });
      return group;
    });
  }

  for (const place of otherPlaces.flat()) {
    if (place.id === 'heaven-sense' || place.id === 'public-dowon') {
      const isScenic = place.id === 'heaven-sense';
      favoriteCatalog.set(place.id, { ...place, category: isScenic ? 'sights' : 'food', artist: isScenic ? '金珉奎' : '洪知秀' });
    }
  }
  const placesByRoute = new Map();
  const pinsByArtist = new Map(Object.entries(mapArtistPins).map(([artist, rows]) => [
    artist, rows.map(([id, type, x, y, label]) => {
      const route = type === 'events' ? id : 'place/' + id;
      const record = favoriteCatalog.get(id);
      const title = record?.name ?? routes.get(route) ?? label;
      const pin = { name: label ?? title, type, x, y, route, iconOnly: type === 'events' };
      placesByRoute.set(route, { ...record, id, title, type });
      if (!routes.has(route)) routes.set(route, title);
      return pin;
    }),
  ]));
  const map = mountPlaceMap(page, { places: [], centerY: 797 / 2, artHeight: 797 });
  const mapRegion = page.querySelector('.main-map');
  const mapEmpty = page.querySelector('.map-artist-empty');
  const list = page.querySelector('#map-artist-list');
  const toggles = [...page.querySelectorAll('[data-map-list-toggle]')];
  const currentArtist = toggles[0];
  const addArtist = page.querySelector('[data-map-picker-open]');
  const searchBar = page.querySelector('.map-search-bar');
  const pickerLayer = page.querySelector('.map-picker-layer');
  const picker = page.querySelector('.map-picker');
  const queryInput = picker.querySelector('input');
  const grid = picker.querySelector('.map-picker-grid');
  const results = picker.querySelector('.map-picker-results');
  const groupBack = picker.querySelector('.map-picker-group-back');
  const tray = picker.querySelector('.map-picker-tray');
  const selected = picker.querySelector('.map-picker-selected');
  const confirm = picker.querySelector('.map-picker-confirm');
  const placeSheet = page.querySelector('.map-place');
  const placeBackTitle = placeSheet.querySelector('.map-place-back > span');
  const placeTitle = placeSheet.querySelector('h1');
  const placeCategory = placeSheet.querySelector('.map-place-category');
  const placeFacts = placeSheet.querySelector('.map-place-facts');
  const placePhoto = placeSheet.querySelector('.map-place-photo');
  const savePlace = placeSheet.querySelector('.map-place-save');
  const storageKey = 'k-pin:map-artists';
  let artistIds = [];
  let activeId = 'winter';
  let category = 'boys';
  let groupId = '';
  let draft = new Set();
  let openPlaceRoute;

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(stored?.ids)) artistIds = [...new Set(stored.ids.filter(id => artById.has(id)))];
    if (artistIds.includes(stored?.activeId)) activeId = stored.activeId;
  } catch { /* In-memory selection still works without storage. */ }

  function setList(open) {
    list.hidden = !open;
    toggles.forEach(button => button.setAttribute('aria-expanded', String(open)));
  }

  function renderActiveArtist() {
    const artist = artById.get(activeId);
    currentArtist.dataset.artist = activeId;
    currentArtist.querySelector('img').src = 'assets/' + artist.image + '.png';
    currentArtist.setAttribute('aria-label', '当前艺人 ' + artist.name + '，切换艺人');
    const pins = pinsByArtist.get(activeId) ?? [];
    map.setPlaces(pins);
    mapEmpty.hidden = pins.length > 0;
    const ordered = [activeId, ...artistIds.filter(id => id !== activeId)];
    list.innerHTML = ordered.map(id => {
      const entry = artById.get(id);
      return `<button type="button" data-map-artist="${id}" aria-pressed="${id === activeId}"><img src="assets/${entry.image}.png" alt="">${entry.name}</button>`;
    }).join('');
  }

  function persistArtists() {
    try { localStorage.setItem(storageKey, JSON.stringify({ ids: artistIds, activeId })); } catch { /* In-memory selection still works. */ }
  }

  function optionMarkup(artist, action) {
    const status = action === 'select' ? ` aria-pressed="${draft.has(artist.id)}"` : '';
    return `<button class="map-artist-option" type="button" data-picker-${action}="${artist.id}"${status}
      ${artist.group ? 'data-is-group' : ''} ${bordered.has(artist.id) ? 'data-bordered' : ''} aria-label="${artist.name}">
      <span class="map-picker-avatar"><img src="assets/${artist.image}.png" alt=""></span><span>${artist.label ?? artist.name}</span>
    </button>`;
  }

  function renderPicker() {
    const query = searchKey(queryInput.value);
    const group = artById.get(groupId);
    const matches = query ? [...artById.values()].filter(artist => matchesSearch(artist, query)) : null;
    let options;
    if (matches) options = matches.map(artist => optionMarkup(artist, artist.group ? 'group' : 'select'));
    else if (group) options = [group, ...group.members].map(artist => optionMarkup(artist, 'select'));
    else options = groupsByCategory[category].map(artist => optionMarkup(artist, 'group'));
    grid.innerHTML = options.join('');
    groupBack.hidden = !group || Boolean(query);
    groupBack.querySelector('span').textContent = group?.name ?? '';
    picker.querySelector('.map-picker-empty').hidden = options.length > 0;
    picker.querySelectorAll('[data-picker-category]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.pickerCategory === category));
    });
    selected.innerHTML = [...draft].map(id => optionMarkup(artById.get(id), 'remove')).join('');
    tray.hidden = !draft.size && !artistIds.length;
    picker.toggleAttribute('data-has-selection', !tray.hidden);
    confirm.textContent = '确认(' + draft.size + ')';
  }

  function closePicker(restoreFocus = true) {
    if (pickerLayer.hidden) return;
    pickerLayer.hidden = true;
    mapRegion.inert = false;
    searchBar.inert = false;
    if (restoreFocus) addArtist.focus({ preventScroll: true });
  }

  addArtist.addEventListener('click', () => {
    setList(false);
    draft = new Set(artistIds);
    groupId = '';
    queryInput.value = '';
    pickerLayer.hidden = false;
    mapRegion.inert = true;
    searchBar.inert = true;
    renderPicker();
    results.scrollTop = 0;
    picker.focus({ preventScroll: true });
  });
  picker.querySelector('.map-picker-close').addEventListener('click', () => closePicker());
  pickerLayer.addEventListener('click', event => { if (event.target === pickerLayer) closePicker(); });
  picker.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    closePicker();
  });
  queryInput.addEventListener('input', () => {
    renderPicker();
    results.scrollTop = 0;
  });
  picker.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const categoryId = button.dataset.pickerCategory;
    const nextGroup = button.dataset.pickerGroup;
    const choice = button.dataset.pickerSelect ?? button.dataset.pickerRemove;
    if (categoryId) {
      category = categoryId;
      groupId = '';
      queryInput.value = '';
    } else if (nextGroup) {
      groupId = nextGroup;
      category = artById.get(nextGroup).category;
      queryInput.value = '';
    } else if (button === groupBack) {
      groupId = '';
    } else if (choice) {
      if (draft.has(choice)) draft.delete(choice);
      else draft.add(choice);
    } else {
      return;
    }
    renderPicker();
    if (!choice) results.scrollTop = 0;
    if (nextGroup) groupBack.focus({ preventScroll: true });
    if (choice) (grid.querySelector(`[data-picker-select="${choice}"]`) ?? confirm).focus({ preventScroll: true });
  });
  confirm.addEventListener('click', () => {
    artistIds = [...draft];
    if (!draft.has(activeId)) activeId = artistIds[0] ?? 'winter';
    renderActiveArtist();
    persistArtists();
    closePicker();
  });
  toggles.forEach(button => button.addEventListener('click', () => setList(list.hidden)));
  list.addEventListener('click', event => {
    const artist = event.target.closest('[data-map-artist]');
    if (!artist) return;
    activeId = artist.dataset.mapArtist;
    renderActiveArtist();
    persistArtists();
    setList(false);
    currentArtist.focus({ preventScroll: true });
  });
  page.addEventListener('click', event => {
    if (!event.target.closest('.map-artist-tools, .map-artist-list')) setList(false);
  });

  function showPlace(route) {
    if (openPlaceRoute === route) return;
    openPlaceRoute = route;
    const place = placesByRoute.get(route);
    page.toggleAttribute('data-place-open', Boolean(place));
    placeSheet.hidden = !place;
    if (!place) return;
    placeTitle.textContent = placeBackTitle.textContent = place.title;
    placeCategory.firstElementChild.className = 'bree-pin bree-pin--' + place.type;
    placeCategory.lastElementChild.textContent = mapCategoryLabels[place.type];
    placeFacts.replaceChildren(...[place.address, place.artist, place.note].filter(Boolean).map(text => {
      const line = document.createElement('p');
      line.textContent = text;
      return line;
    }));
    placePhoto.innerHTML = place.image ? photo(place.image, place.crop) : '';
    savePlace.hidden = !favoriteCatalog.has(place.id);
    savePlace.dataset.placeSave = place.id;
    savePlace.setAttribute('aria-pressed', String(favoritePlaces.has(place.id)));
    placeSheet.querySelector('.map-place-card').scrollTop = 0;
    placeSheet.focus({ preventScroll: true });
  }

  renderActiveArtist();
  return {
    render: map.render,
    showPlace,
    hasPlace: route => placesByRoute.has(route),
    leave() { setList(false); closePicker(false); showPlace(); },
  };
}
