const artists = [
  { name: '金玟庭', id: 'winter', image: 'artist-winter' },
  { name: 'TWS', id: 'tws', image: 'artist-tws' },
  { name: 'EVAN', id: 'evan', image: 'artist-evan' },
  { name: 'aespa', id: 'aespa', image: 'artist-aespa' },
  { name: 'SEVENTEEN', id: 'seventeen', image: 'artist-seventeen' },
];

const followedArtists = [...artists, { name: '金道勋', id: 'dohoon', image: 'artist-dohoon' }].map((artist, index) => ({
  ...artist,
  visits: (artists.length + 1 - index) * 4,
  followedOrder: index,
  followed: true,
  aliases: {
    winter: ['Winter', '金冬天'],
    dohoon: ['Dohoon', '도훈'],
  }[artist.id] ?? [],
}));

const recommendations = [
  { id: 'seoul-forest', name: '打卡首尔林的winter forest', artist: '金玟庭', image: 'recommend-left', crop: '-30px,-30px,338px,425px', side: 'previous' },
  { id: 'blue-location', name: 'BLUE MV取景地', artist: '金玟庭', image: 'recommend-blue', side: 'featured' },
  { id: 'recommend-next', name: '道勋和炅潣的同款韩式烤肉', artist: 'TWS', image: 'recommend-right', crop: '-0.04%,-1.68%,101.52%,103.08%', side: 'next' },
];

const popularPlaces = [
  { id: 'bree-coffee', name: 'Bree coffee', note: '在这里吃过汉堡', image: 'popular-bree', crop: '0%,-3.6%,100%,133.96%' },
  { id: 'breadworks', name: 'Breadworks TENOZ', note: '在这里吃过柠檬薄荷刨冰', image: 'popular-breadworks', crop: '0%,-9.27%,100%,133.33%' },
  { id: 'benny-cake', name: 'BENNY CAKE', note: '在这里吃过生日蛋糕', image: 'popular-benny', crop: '-1.62%,-16.9%,101.71%,166.2%' },
];

const artistPlaces = [
  {
    title: '金玟庭去过的地点', id: 'winter',
    places: [
      { id: 'seoul-forest', name: '首尔林', category: 'sights', image: 'winter-seoul-forest', crop: '-16.45%,-76.58%,116.41%,253.09%' },
      { id: 'breadworks', name: 'breadworks TENNOZ', image: 'winter-breadworks', crop: '0%,-0.09%,100%,133.28%' },
      { id: 'benny-cake', name: 'BENNY CAKE', image: 'winter-benny', crop: '0%,-11.97%,100%,131.69%' },
    ],
  },
  {
    title: 'TWS去过的地点', id: 'tws',
    places: [
      { id: 'seongsu-chicken', name: '圣水洞烤鸡店', artist: '金道勋', note: '在这里吃过烤鸡', image: 'tws-bree', crop: '0.16%,-7.71%,100%,133.28%' },
      { id: 'gyeonggi-duck', name: '京畿道炖鸭', artist: '申惟', note: '在这里吃过炖鸭', image: 'tws-breadworks', crop: '0.28%,-13.05%,100%,125%' },
      { id: 'gyukatsu', name: '日式炸牛排', popularName: '日式炸牛排店', artist: '申惟和金道勋', note: '在这里吃过烤牛排套餐', image: 'tws-benny', crop: '0%,-30.37%,100%,138.75%' },
    ],
  },
  {
    title: 'SEVENTEEN去过的地点', id: 'seventeen',
    places: [
      { id: 'gopchang', name: '烤牛肠店 孔德总店', image: 'svt-gopchang', crop: '-19.83%,0.27%,151.78%,100%' },
      { id: 'common-era', name: 'common era', category: 'shopping', image: 'svt-common-era' },
      { id: 'lotte-world', name: '乐天世界', category: 'sights', image: 'svt-lotte-world', crop: '-3.36%,-30.66%,106.78%,140.26%' },
    ],
  },
];

const otherPlaces = [
  [
    { id: 'public-dowon', name: 'Public Dowon', note: '洪知秀同款taco', image: 'public-dowon', crop: '-9.65%,-31.53%,109.65%,138.04%' },
    { id: 'ichon-park', name: '二村汉江公园', note: 'cortisMV拍摄地', image: 'ichon-park', crop: '-7.6%,0%,116.97%,100%' },
  ],
  [
    { id: 'svt-mv', name: 'SVT MV拍摄地', collection: [
      { name: 'jxj 12 o’clock 拍摄地', image: 'svt-mv-jxj' },
      { name: 'svt mini12 拍摄地', image: 'svt-mv-mini', crop: '-19.02%,-23.35%,134.06%,126.35%' },
      { name: 'dino 吉BOARD 拍摄地', image: 'svt-mv-dino' },
    ] },
    { id: 'heaven-sense', name: '圣水洞Heaven Sense', note: '金珉奎同款涂鸦墙', image: 'heaven-sense', crop: '0%,-0.06%,102.41%,100.13%' },
    { id: 'other-place', name: '其他热门打卡地点', image: 'other-place', crop: '-0.07%,-30.34%,100.13%,213.25%' },
  ],
];

const events = [
  { id: 'journey-into-dreaming', series: 'JEONGHAN X JOSHUA', name: 'JOURNEY INTO [DREAMING]…', shortName: 'JOURNEY INTO…', artist: 'JEONGHAN X JOSHUA', poster: 'event-poster', background: 'ticket', date: '02/20-02/21' },
  { id: 'event-next', name: 'EVAN FAN LIVE ‘EVERLASTING’ IN HONG KONG', artist: 'EVAN', poster: 'event-poster-evan', crop: '-3.31%,0%,107.14%,100%', background: 'ticket-next', date: '02/20' },
];

const categoryIcons = {
  food: { default: 'category-food-inactive', selected: 'category-food' },
  sights: { default: 'category-sights', selected: 'category-sights-active' },
  shopping: { default: 'category-shopping', selected: 'category-shopping-active' },
};

const favoriteStorageKey = 'k-pin:saved-places';
const favoritePlaces = new Set(['breadworks', 'benny-cake']);
try {
  const stored = JSON.parse(localStorage.getItem(favoriteStorageKey));
  if (Array.isArray(stored)) {
    favoritePlaces.clear();
    for (const id of stored) if (typeof id === 'string') favoritePlaces.add(id);
  }
} catch { /* The prototype can keep favorites in memory if storage is unavailable. */ }

const favoriteCatalog = new Map(artistPlaces.flatMap(group => group.places.map(place => [place.id, {
  ...place,
  category: place.category ?? 'food',
  artist: place.artist ?? artists.find(artist => artist.id === group.id).name,
}])));

const assets = 'assets/';
const icon = (name, className = '') => `<img class="${className}" src="${assets}${name}.svg" alt="">`;

function photo(image, crop, { lazy = false } = {}) {
  const loading = lazy ? ' loading="lazy"' : '';
  if (!crop) return `<img class="photo cover" src="${assets}${image}.png" alt="" draggable="false"${loading}>`;
  const [left, top, width, height] = crop.split(',');
  return `<img class="photo crop" src="${assets}${image}.png" alt="" draggable="false"${loading} style="--left:${left};--top:${top};--width:${width};--height:${height}">`;
}

function metrics(icons, className = '') {
  return `<span class="metrics ${className}">
    <span>${icon(icons[0])}16k</span>
    <span>${icon(icons[1])}1k</span>
    <span>${icon(icons[2])}0.5k</span>
  </span>`;
}

const device = document.querySelector('.device');
function fitDevice() {
  const margin = 16;
  const scale = Math.min(1, (innerWidth - margin) / device.offsetWidth, (innerHeight - margin) / device.offsetHeight);
  device.style.setProperty('--device-scale', scale);
}
window.addEventListener('resize', fitDevice);
fitDevice();

document.querySelector('#artist-list').innerHTML = artists.map(artist => `
  <button class="artist" type="button" data-route="artist/${artist.id}" data-title="${artist.name}">
    <span class="avatar avatar--${artist.id}">${photo(artist.image, artist.crop)}</span>
    <span>${artist.name}</span>
  </button>
`).join('');

const hero = document.querySelector('#recommendations');
hero.innerHTML = recommendations.map(item => `
  <button class="recommendation recommendation--${item.side}" type="button" data-route="place/${item.id}" data-title="${item.name}">
    ${photo(item.image, item.crop)}
    <span class="recommendation-shade"></span>
    ${metrics(item.side === 'next'
      ? ['recommend-next-view', 'recommend-next-heart', 'recommend-next-pin']
      : ['recommend-view', 'recommend-heart', 'recommend-pin'], 'recommendation-metrics')}
    <span class="recommendation-copy">
      <span class="recommendation-artist">${item.artist}</span>
      <span>${item.name}</span>
    </span>
  </button>
`).join('');

const popular = document.querySelector('#popular-places');
const popularSection = popular.closest('.popular');
const popularMetricIcons = ['metrics-view', 'metrics-heart', 'metrics-bookmark'];
const categoryButtons = Array.from(popularSection.querySelectorAll('[data-category]'));
popular.innerHTML = [popularPlaces, artistPlaces[1].places].map(group => `
  <div class="popular-group">
    ${group.map(place => `
      <button class="popular-row" type="button" data-route="place/${place.id}" data-title="${place.name}">
        <span class="popular-photo">${photo(place.image, place.crop)}</span>
        <span class="popular-copy">
          <span class="popular-name">${place.popularName ?? place.name}</span>
          <span class="popular-note">${place.artist ?? '金冬天'}<br>${place.note}</span>
          ${metrics(popularMetricIcons)}
        </span>
      </button>
    `).join('')}
  </div>
`).join('');

document.querySelector('#event-tickets').innerHTML = events.map(event => `
  <button class="ticket" type="button" data-route="${event.id}" data-title="${event.name}" aria-label="${event.name}">
    ${icon(event.background, 'ticket-base')}
    <span class="ticket-content">
      <span class="ticket-poster">${photo(event.poster, event.crop)}</span>
      <span class="ticket-copy">
        <span class="ticket-title">${event.series
          ? `${event.series}<span class="ticket-title-line">${event.shortName}</span>`
          : event.name}</span>
        <span class="ticket-artists">${event.artist}</span>
        <span class="ticket-venue">中国香港 | 亚洲国际博览馆</span>
      </span>
    </span>
    ${icon('ticket-perforation', 'ticket-perforation')}
    <span class="ticket-dates">
      <span><span class="ticket-date-label">YEAR</span><span>2027</span></span>
      <span><span class="ticket-date-label">DATE</span><span>${event.date}</span></span>
    </span>
  </button>
`).join('');

document.querySelector('#artist-groups').innerHTML = artistPlaces.map(group => `
  <div class="artist-group" data-artist="${group.id}">
    <button class="artist-group-title" type="button" data-route="${group.id === 'winter' ? 'artist/winter' : 'artist-places/' + group.id}" data-title="${group.title}">
      ${group.title} ${icon('chevron-artist', 'right-chevron')}
    </button>
    <div class="place-track horizontal" aria-label="${group.title}，左右滑动浏览" tabindex="0">
      ${group.places.map(place => `
        <article class="place-tile">
          <button class="place-cover" type="button" data-route="place/${place.id}" data-title="${place.name}">
            ${photo(place.image, place.crop)}
            <span class="place-shade"></span>
            <span class="place-caption">${place.name}</span>
          </button>
          <button class="bookmark" type="button" data-place-save="${place.id}" aria-label="收藏 ${place.name}" aria-pressed="${favoritePlaces.has(place.id)}">
            ${icon('bookmark-outline', 'unsaved')}
            ${icon('bookmark-filled', 'saved')}
          </button>
        </article>
      `).join('')}
    </div>
  </div>
`).join('');

function otherPlaceCard(place) {
  if (place.collection) {
    return `<article class="mv-collection">
      <button class="collection-title" type="button" data-route="place/${place.id}" data-title="${place.name}">${place.name}</button>
      ${place.collection.map((entry, index) => `
        <button class="collection-entry" type="button" data-route="place/${place.id}/${index + 1}" data-title="${entry.name}">
          <span class="collection-thumbnail">${photo(entry.image, entry.crop)}</span>${entry.name}
        </button>
      `).join('')}
    </article>`;
  }
  return `<button class="other-card" type="button"
    data-route="place/${place.id}" data-title="${place.name}" aria-label="${place.name}">
    <span class="other-photo ${place.note ? '' : 'other-photo--short'}">${photo(place.image, place.crop)}</span>
    ${place.note ? `<span class="other-details">
      <span class="other-name">${place.name}</span>
      <span class="other-note">${place.note}</span>
      <span class="other-likes">${icon('other-heart')}1k</span>
    </span>` : ''}
  </button>`;
}

document.querySelector('#masonry').innerHTML = otherPlaces.map(column => `
  <div class="masonry-column">${column.map(otherPlaceCard).join('')}</div>
`).join('');

const screen = document.querySelector('.screen');
const scrollarea = document.querySelector('.screen-scroll');
const tabBar = document.querySelector('.tab-bar');
const primaryTabs = [...tabBar.querySelectorAll('.tab')];
const homeTab = primaryTabs[0];
const mapPage = document.querySelector('#map-page');
const tripPage = document.querySelector('#trip-page');
const searchPage = document.querySelector('#search-page');
const followingPage = document.querySelector('#following-page');
const winterPage = document.querySelector('#winter-page');
const aespaPage = createAespaProfile(winterPage);
const breePage = document.querySelector('#bree-page');
const myPage = document.querySelector('#profile-page');
const winterArtist = followedArtists.find(artist => artist.id === 'winter');
const pages = new Map([['map', mapPage], ['trip', tripPage], ['search', searchPage], ['following', followingPage], ['artist/winter', winterPage], ['artist/aespa', aespaPage], ['place/bree-coffee', breePage], ['profile', myPage]]);
const dialog = document.querySelector('.route-dialog');
const routeTitle = document.querySelector('#route-title');
const routes = new Map(Array.from(screen.querySelectorAll('[data-route]'), entry => [
  entry.dataset.route,
  entry.dataset.title || entry.getAttribute('aria-label') || entry.textContent.trim(),
]));
// The same location may appear in several sections with different captions.
routes.set('place/benny-cake', 'BENNY CAKE');
routes.set('artist/dohoon', '金道勋');
routes.set('artist/winter', winterArtist.name);
routes.set('artist-places/winter', winterArtist.name);

const initialHistory = [
  ['TWS', 50], ['济州岛', 64], ['洪知秀', 64], ['SEVENTEEN', 98],
  ['狎鸥亭罗德奥街', 119], ['申惟', 50], ['金冬天', 64], ['金道勋', 64],
];
const historyWidths = new Map(initialHistory);
let searchHistory = initialHistory.map(([name]) => name);
let historyExpanded = false;
const searchInput = document.querySelector('#global-search');
const historySection = document.querySelector('#search-history');
const historyChips = document.querySelector('#search-history-chips');
const historyNote = document.querySelector('#search-history-note');
const searchResults = document.querySelector('#search-results');
const searchResultList = document.querySelector('#search-result-list');
const searchEmpty = document.querySelector('#search-empty');
const searchCamera = document.querySelector('#global-search-camera');
const searchClear = document.querySelector('#global-search-clear');
const searchRelated = document.querySelector('#search-related');
const artistSearchItems = [
  { ...winterArtist, agency: 'SM ENTERTAINMENT  aespa' },
  { id: 'taehyung', name: '金泰亨', image: 'search-taehyung', agency: 'HYBE ENTERTAINMENT  BTS' },
  { id: 'dohoon', name: '金道勋', image: 'search-dohoon', crop: '0%,-0.63%,100%,133.28%', agency: 'PLEDIS  TWS' },
  { id: 'gaeul', name: '金秋天', image: 'search-gaeul', agency: 'STARSHIP ENTERTAINMENT  IVE' },
  { id: 'jisoo', name: '金智秀', image: 'search-jisoo', agency: 'YG BLACKPINK' },
  { id: 'jiwon', name: '金志垣', image: 'search-jiwon', crop: '0%,-0.2%,100%,158.8%', agency: 'STARSHIP ENTERTAINMENT  IVE' },
  { id: 'dayeon', name: '金多绚', image: 'search-dayeon', crop: '-5.26%,0%,112.78%,150.38%', agency: 'SM ENTERTAINMENT  Hearts2Hearts' },
  { id: 'juhoon', name: '金主训', image: 'search-juhoon', crop: '0%,-8.5%,100%,175.19%', agency: 'BIGHIT MUSIC CORTIS' },
].map(artist => ({ ...artist, route: 'artist/' + artist.id }));
artistSearchItems.forEach(artist => routes.set(artist.route, artist.name));

const searchBree = { ...popularPlaces[0], height: 180, caption: '金冬天同款汉堡' };
const searchBreadworks = { ...popularPlaces[1], height: 212, caption: '金冬天同款冰沙', crop: '0%,-5.32%,100%,112.99%' };
const searchBenny = { ...popularPlaces[2], height: 231, caption: '金冬天同款蛋糕', crop: '-1.62%,-23.14%,101.71%,129.6%' };
const searchForest = { ...artistPlaces[0].places[0], height: 180, caption: '金冬天同款机位', shaded: true };
document.querySelector('#search-related-grid').innerHTML = [
  [searchBree, searchBenny, searchBree],
  [searchBreadworks, searchForest, searchBreadworks],
].map(column => `<div class="search-related-column">${column.map(place => `
  <button class="search-related-card" type="button" data-route="place/${place.id}">
    <span class="search-related-photo${place.shaded ? ' search-related-photo--shaded' : ''}" style="height:${place.height}px">${photo(place.image, place.crop)}</span>
    <span class="search-related-copy">
      <span class="search-related-name">${place.name}</span>
      <span class="search-related-caption">${place.caption}</span>
      <span class="search-related-stars">${icon('search-related-star')}1k</span>
    </span>
  </button>`).join('')}</div>`).join('');

const localSearchItems = [
  ...followedArtists.map(artist => ({ name: artist.name, route: 'artist/' + artist.id, aliases: artist.aliases })),
  ...Array.from(routes, ([route, name]) => ({ name, route })).filter(item => item.route.startsWith('place/') && !item.route.startsWith('place/bree-coffee/')),
];

function searchKey(value) {
  return value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
}

function matchesSearch(item, query) {
  return [item.name, ...(item.aliases ?? [])].some(name => searchKey(name).includes(query));
}

function renderSearchHistory() {
  const terms = historyExpanded ? searchHistory : searchHistory.slice(0, 8);
  historyChips.replaceChildren(...terms.map(term => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'search-chip';
    button.textContent = term;
    if (historyWidths.has(term)) button.style.width = historyWidths.get(term) + 'px';
    button.addEventListener('click', () => runSearch(term));
    return button;
  }));
  if (terms.length) {
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'search-history-more';
    more.setAttribute('aria-label', historyExpanded ? '收起历史记录' : '展开历史记录');
    more.setAttribute('aria-expanded', String(historyExpanded));
    more.innerHTML = icon('search-history-circle') + icon('search-history-arrow');
    more.addEventListener('click', () => {
      historyExpanded = !historyExpanded;
      renderSearchHistory();
      historyChips.querySelector('.search-history-more').focus({ preventScroll: true });
    });
    historyChips.append(more);
  }
  historyNote.hidden = searchHistory.length > 0 && (!historyExpanded || searchHistory.length > 8);
  historyNote.textContent = searchHistory.length ? '没有更多历史记录' : '暂无历史记录';
}

function renderSearch(term, submitted = false) {
  const query = searchKey(term);
  historySection.hidden = Boolean(query);
  searchResults.hidden = !query;
  searchClear.hidden = !searchInput.value.length;
  searchCamera.hidden = !searchClear.hidden;
  if (!query) {
    searchPage.dataset.searchState = 'history';
    searchRelated.hidden = true;
    searchEmpty.hidden = true;
    searchResultList.replaceChildren();
    return;
  }
  const people = artistSearchItems.filter(item => matchesSearch(item, query));
  const winterResult = submitted && people.length === 1 && people[0].id === 'winter';
  const showPeople = people.length > 0;
  searchPage.dataset.searchState = showPeople ? (winterResult ? 'winter' : 'artists') : 'results';
  searchRelated.hidden = !winterResult;
  document.querySelector('#search-results-title').hidden = showPeople;
  const arrow = winterResult ? 'search-exact-arrow' : 'search-result-arrow';
  searchClear.querySelector('img:first-child').src = `assets/${winterResult ? 'search-exact-clear' : 'search-query-clear'}-bg.svg`;
  searchClear.querySelector('img:last-child').src = `assets/${winterResult ? 'search-exact-clear' : 'search-query-clear'}-mark.svg`;
  const results = showPeople ? people : localSearchItems.filter(item => matchesSearch(item, query));
  searchResultList.replaceChildren(...results.map(item => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'search-result';
    if (showPeople) {
      const agency = winterResult ? 'SM ENTERTAINMENT    aespa' : item.agency;
      button.classList.add('artist-search-result');
      button.innerHTML = `<span class="avatar avatar--${item.id}">${photo(item.image, item.crop)}</span>
        <span class="artist-search-copy"><span class="artist-search-name"></span><span class="artist-search-agency">${agency}</span></span>
        ${icon(arrow, 'artist-search-arrow')}`;
      const name = button.querySelector('.artist-search-name');
      const matchingText = winterResult ? -1 : item.name.toLowerCase().indexOf(query);
      if (matchingText === -1) name.textContent = item.name;
      else {
        const highlight = document.createElement('mark');
        highlight.textContent = item.name.slice(matchingText, matchingText + query.length);
        name.append(item.name.slice(0, matchingText), highlight, item.name.slice(matchingText + query.length));
      }
    } else {
      button.textContent = item.name;
    }
    button.dataset.route = item.route;
    if (!submitted) button.addEventListener('click', () => rememberSearch(item.name));
    row.append(button);
    return row;
  }));
  searchEmpty.hidden = results.length > 0;
}

function rememberSearch(term) {
  const key = searchKey(term);
  if (!key) return;
  searchHistory = [term, ...searchHistory.filter(item => searchKey(item) !== key)];
  renderSearchHistory();
}

function runSearch(term) {
  searchInput.value = term.trim();
  rememberSearch(searchInput.value);
  renderSearch(searchInput.value, true);
  searchPage.scrollTop = 0;
}

document.querySelector('#global-search-form').addEventListener('submit', event => {
  event.preventDefault();
  runSearch(searchInput.value);
});
searchInput.addEventListener('input', event => {
  if (!event.isComposing) renderSearch(searchInput.value);
});
searchInput.addEventListener('compositionend', () => renderSearch(searchInput.value));
searchClear.addEventListener('click', () => {
  runSearch('');
  searchInput.focus({ preventScroll: true });
});
document.querySelector('#clear-search-history').addEventListener('click', () => {
  searchHistory = [];
  historyExpanded = false;
  renderSearchHistory();
});
renderSearchHistory();

const followingInput = document.querySelector('#following-query');
const followedList = document.querySelector('#followed-artists');
const followingEnd = document.querySelector('#following-end');
const sortTrigger = document.querySelector('#following-sort-trigger');
const sortLabel = document.querySelector('#following-sort-label');
const sortOptions = document.querySelector('#following-sort-options');
let followSort = 'frequent';

function renderFollowedArtists() {
  const query = searchKey(followingInput.value);
  const matches = followedArtists.filter(artist => artist.followed && matchesSearch(artist, query));
  matches.sort((a, b) => followSort === 'recent' ? b.followedOrder - a.followedOrder : b.visits - a.visits);
  followedList.innerHTML = matches.map((artist, index) => `
    <li class="followed-row">
      <button class="followed-artist" type="button" data-route="artist/${artist.id}">
        <span class="avatar avatar--${artist.id}">${photo(artist.image, artist.crop)}</span>
        <span>${artist.name}</span>
      </button>
      ${index === matches.length - 1 ? '' : icon('following-divider', 'following-divider')}
    </li>
  `).join('');
  followingEnd.textContent = matches.length ? '-没有更多了-' : '没有找到相关艺人';
}

function showSortOptions(open) {
  sortOptions.hidden = !open;
  sortTrigger.setAttribute('aria-expanded', String(open));
}

followingInput.addEventListener('input', renderFollowedArtists);
sortTrigger.addEventListener('click', () => showSortOptions(sortOptions.hidden));
sortOptions.addEventListener('click', event => {
  const option = event.target.closest('[data-follow-sort]');
  if (!option) return;
  followSort = option.dataset.followSort;
  sortLabel.textContent = option.textContent;
  sortOptions.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button === option));
  });
  showSortOptions(false);
  sortTrigger.focus();
  renderFollowedArtists();
});
followingPage.addEventListener('click', event => {
  if (!event.target.closest('.following-sort')) showSortOptions(false);
});
followingPage.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !sortOptions.hidden) {
    showSortOptions(false);
    sortTrigger.focus();
  }
});
renderFollowedArtists();

function syncArtistFollow(id, followed) {
  const artist = followedArtists.find(item => item.id === id);
  artist.followed = followed;
  if (followed) artist.followedOrder = Math.max(...followedArtists.map(item => item.followedOrder)) + 1;
  document.querySelector(`#artist-list [data-route="artist/${id}"]`).hidden = !followed;
  if (id === 'winter') document.querySelector('.artist-group[data-artist="winter"]').hidden = !followed;
  renderFollowedArtists();
}

const profileViews = new Map([['winter', winterPage], ['aespa', aespaPage]].map(([id, page]) => [
  'artist/' + id, mountArtistProfile(page, { photo, icon, popularPlaces, routes, favoritePlaces, favoriteCatalog, group: id === 'aespa',
    onFollowChange: followed => syncArtistFollow(id, followed) }),
]));
const breeView = mountBreeDetails(breePage, { photo, routes });
const mapView = mountMapPage(mapPage, { routes, favoriteCatalog, favoritePlaces, otherPlaces, photo, searchKey, matchesSearch });
const tripView = mountTripPage(tripPage, {
  favoriteCatalog, favoritePlaces, photo, icon, searchKey, goBack,
  replaceRoute(route) {
    history.replaceState(history.state, '', '#' + route);
    updateRoute(route);
  },
});

const favoriteCards = myPage.querySelector('.profile-places');
const favoriteEmpty = myPage.querySelector('.profile-empty');
const favoriteCategories = {
  food: { title: '美食', icon: 'profile-place-food', stops: '#af8164,#58413c' },
  sights: { title: '景点', icon: 'winter-sights-active', stops: '#929d55,#455938' },
  shopping: { title: '购物', icon: 'winter-shopping-active', stops: '#66709c,#323441' },
};

function renderFavorites() {
  const saved = [...favoritePlaces].map(id => favoriteCatalog.get(id)).filter(Boolean);
  favoriteCards.innerHTML = saved.map(place => {
    const category = favoriteCategories[place.category];
    const [top, bottom] = (place.stops ?? category.stops).split(',');
    return `<article class="winter-place" style="--card-top:${top};--card-bottom:${bottom}">
      <button class="winter-place-main" type="button" data-route="place/${place.id}">
        <span class="winter-place-photo">${photo(place.image, place.crop, { lazy: true })}</span>
        <span class="winter-place-details">
          <span>
            <span class="winter-place-name">${place.name}</span>
            ${place.address ? `<span class="winter-place-address">${place.address}</span>` : ''}
          </span>
          <span class="winter-place-note"><span>${place.artist}</span>${place.note ? `<span>${place.note}</span>` : ''}</span>
        </span>
        <span class="profile-category-chip">${icon(category.icon)}${category.title}</span>
      </button>
      <button class="winter-place-save" type="button" data-place-save="${place.id}" aria-label="取消收藏 ${place.name}" aria-pressed="true">${icon('profile-place-star')}</button>
    </article>`;
  }).join('');
  favoriteEmpty.hidden = saved.length > 0;

  screen.querySelectorAll('[data-place-save]').forEach(button => {
    const pressed = favoritePlaces.has(button.dataset.placeSave);
    button.setAttribute('aria-pressed', String(pressed));
    if (button.dataset.unsavedIcon) {
      button.querySelector('img').src = assets + (pressed ? 'bookmark-filled' : button.dataset.unsavedIcon) + '.svg';
    }
  });
}
renderFavorites();
myPage.querySelector('[data-profile-saved]').addEventListener('click', () => myPage.scrollTo({ top: 0, behavior: 'smooth' }));

let currentPage;
let pageEntry;

function updateRoute(freshRoute) {
  const route = location.hash.slice(1);
  const pageRoute = tripView.handles(route) ? 'trip' : route === 'artist-places/winter' ? 'artist/winter' : route;
  const title = routes.get(route);
  const parentPage = history.state?.parentPage;
  const mapPlace = parentPage === 'map' && !pages.has(pageRoute) && mapView.hasPlace(route);
  const nextPage = pages.has(pageRoute) ? pageRoute : title && pages.has(parentPage) ? parentPage : null;
  const selectedTab = primaryTabs.find(tab => tab.dataset.route === route)
    ?? primaryTabs.find(tab => tab.dataset.route === nextPage)
    ?? homeTab;
  for (const tab of primaryTabs) {
    if (tab === selectedTab) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  if (nextPage !== currentPage) {
    const previous = currentPage;
    if (previous === 'place/bree-coffee') breeView.closePhotoPreview();
    if (previous === 'map') mapView.leave();
    if (previous === 'trip') tripView.leave();
    currentPage = nextPage;
    if (nextPage) screen.dataset.page = nextPage;
    else delete screen.dataset.page;
    scrollarea.inert = Boolean(nextPage);
    tabBar.hidden = Boolean(nextPage && !['profile', 'map', 'trip'].includes(nextPage));
    for (const [key, page] of pages) page.hidden = key !== nextPage;
    if (nextPage === 'map') mapView.render();
    if (nextPage === 'place/bree-coffee') {
      if (freshRoute === nextPage) breeView.showOverview();
      else if (!breePage.dataset.expanded) breeView.renderMap();
    }
    if (nextPage === 'following') {
      showSortOptions(false);
      renderFollowedArtists();
    }
    if (pages.has(pageRoute)) profileViews.get(nextPage)?.restore(nextPage === freshRoute ? undefined : history.state?.artistView);
    if (nextPage === 'search' && (!previous || freshRoute === 'search')) {
      historyExpanded = false;
      renderSearchHistory();
      runSearch('');
      searchInput.focus({ preventScroll: true });
    } else if (nextPage && pages.has(pageRoute)) {
      pages.get(nextPage).focus({ preventScroll: true });
    }
    if (!nextPage && previous) pageEntry?.focus({ preventScroll: true });
  }
  if (nextPage === 'map') mapView.showPlace(mapPlace ? route : undefined);
  if (pageRoute === 'trip') tripView.show(route);
  if (!title || pages.has(pageRoute) || mapPlace) {
    if (dialog.open) dialog.close();
    return;
  }
  routeTitle.textContent = title;
  dialog.querySelector('form button').textContent = nextPage ? '返回' : '返回首页';
  if (!dialog.open) dialog.showModal();
}

function goBack() {
  if (history.state?.prototypeRoute) {
    history.back();
  } else {
    const returnHash = tripView.handles(location.hash.slice(1)) ? '#trip' : '';
    history.replaceState(null, '', location.pathname + location.search + returnHash);
    updateRoute();
  }
}

window.addEventListener('hashchange', updateRoute);
dialog.addEventListener('close', () => {
  const route = location.hash.slice(1);
  if (history.state?.parentPage === 'map' && mapView.hasPlace(route)) return;
  if (tripView.handles(route)) return;
  if (routes.has(route) && !pages.has(route) && route !== 'artist-places/winter') goBack();
});

const heroLoop = new LoopingTrack(hero, { start: 1, centered: true });
const popularLoop = new LoopingTrack(popular);
new LoopingTrack(document.querySelector('#event-tickets'));
document.querySelectorAll('.place-track').forEach(track => new LoopingTrack(track));

function selectCategory(category) {
  popularLoop.reset();
  if (popularSection.dataset.activeCategory === category) return;
  popularSection.dataset.activeCategory = category;
  categoryButtons.forEach(button => {
    const key = button.dataset.category;
    const selected = key === category;
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('img').src = assets + categoryIcons[key][selected ? 'selected' : 'default'] + '.svg';
  });
  const prefix = category === 'food' ? '' : category + '-';
  popularSection.querySelector('.refresh img').src = assets + prefix + 'refresh.svg';
  popular.querySelectorAll('.metrics').forEach(row => {
    row.querySelectorAll('img').forEach((image, index) => {
      image.src = assets + prefix + popularMetricIcons[index] + '.svg';
    });
  });
}

screen.addEventListener('click', event => {
  const favorite = event.target.closest('[data-place-save]');
  if (favorite) {
    const place = favorite.dataset.placeSave;
    if (!favoriteCatalog.has(place)) return;
    if (favoritePlaces.has(place)) favoritePlaces.delete(place);
    else favoritePlaces.add(place);
    try { localStorage.setItem(favoriteStorageKey, JSON.stringify([...favoritePlaces])); } catch { /* The in-memory list stays usable. */ }
    renderFavorites();
    if (!favorite.isConnected) myPage.querySelector('[data-profile-saved]').focus({ preventScroll: true });
    return;
  }
  if (event.target.closest('[data-back]')) {
    goBack();
    return;
  }
  if (event.target.closest('[data-home]')) {
    if (['profile', 'map', 'trip'].includes(currentPage)) {
      history.pushState(null, '', location.pathname + location.search);
      updateRoute();
      homeTab.focus({ preventScroll: true });
    }
    scrollarea.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (event.target.closest('.refresh')) {
    popularLoop.step(1);
    return;
  }
  const category = event.target.closest('[data-category]');
  if (category) {
    selectCategory(category.dataset.category);
    return;
  }
  const entry = event.target.closest('[data-route]');
  if (!entry) return;
  const cardIndex = heroLoop.items.indexOf(entry);
  if (cardIndex !== -1 && cardIndex !== heroLoop.nearest()) {
    heroLoop.goTo(cardIndex);
    return;
  }
  const route = entry.dataset.route;
  if (route === 'profile' && currentPage === 'profile') {
    myPage.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (route === 'map' && currentPage === 'map') return;
  if (route === 'trip' && location.hash === '#trip') return;
  if (!currentPage && pages.has(route)) pageEntry = entry;
  const currentProfile = profileViews.get(currentPage);
  if (currentProfile) history.replaceState({ ...history.state, artistView: currentProfile.capture() }, '');
  const visited = followedArtists.find(artist => route === 'artist/' + artist.id);
  if (visited) visited.visits++;
  history.pushState({ prototypeRoute: true, parentPage: currentPage }, '', '#' + route);
  updateRoute(route);
});

updateRoute();
