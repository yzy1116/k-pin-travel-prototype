function createAespaProfile(source) {
  const page = source.cloneNode(true);
  page.id = 'aespa-page';
  page.classList.add('aespa-page');
  page.dataset.nodeId = '377:4009';
  for (const node of [page, ...page.querySelectorAll('[id], [aria-labelledby], [aria-controls]')]) {
    for (const attribute of ['id', 'aria-labelledby', 'aria-controls']) {
      const value = node.getAttribute(attribute);
      if (value?.startsWith('winter-')) node.setAttribute(attribute, value.replace('winter-', 'aespa-'));
    }
  }
  page.querySelector('h1').textContent = 'aespa';
  for (const [selector, asset] of [
    ['.winter-cover img', 'aespa-cover.png'], ['.winter-hero-back img:last-child', 'aespa-back.svg'],
    ['.winter-options img:last-child', 'aespa-more.svg'], ['.winter-agency img', 'aespa-agency.svg'],
    ['.winter-follow img', 'aespa-follow-plus.svg'], ['.winter-hero-back img:first-child', 'aespa-header-glass.svg'],
    ['.winter-options img:first-child', 'aespa-header-glass.svg'],
  ]) page.querySelector(selector).src = 'assets/' + asset;
  page.querySelector('.winter-options').dataset.route = 'artist/aespa/options';
  const follow = page.querySelector('.winter-follow');
  follow.setAttribute('aria-pressed', 'false');
  follow.querySelector('span').textContent = '关注';
  follow.querySelector('img').hidden = false;
  source.after(page);
  return page;
}

function mountArtistProfile(page, { photo, icon, popularPlaces, routes, favoritePlaces, favoriteCatalog, onFollowChange, group = false }) {
  const tokyo = '2 Chome-1-6 Higashishinagawa, Shinagawa City, Tokyo';
  const cheongdam = '首尔特别市 江南区 清潭洞 131-14';
  const guri = '京畿道 九里市 土坪洞 810';
  const makePlace = (id, name, image, address, note, stops, crop) => ({ id, name, image, address, note, stops, crop });
  const foodStops = ['#af8164,#58413c', '#7a6d67,#3d322e', '#ad8f66,#976b3c'];
  const places = group ? {
    food: [
      { ...makePlace('aespa-silbiok', 'Silbiok海带面店', 'aespa-silbiok', '首尔特别市 城东区 圣水洞二街 273-52', '同款牛肉海带汤', '#8a84a5,#4b4569', '-60.15%,0%,217.91%,100.48%'), artist: '吉吉柳姐' },
      { ...makePlace('aespa-taegeukdang', 'Taegeukdang乐天世界购物中心店', 'aespa-taegeukdang', '首尔特别市 松坡区 新川洞 29, B1楼', '同款乐天世界面包店', '#c4ae7e,#916e46', '-30.08%,-12.49%,178.76%,124.39%'), artist: '冬柚' },
      { ...makePlace('aespa-school', 'THE WAY TO SCHOOL', 'aespa-school', '京畿道 富川市 远美区 驿谷洞 45-26', '团综同款餐厅', '#839f86,#42584b', '-29.93%,-17.86%,188.43%,130.95%'), artist: 'aespa' },
    ],
    sights: [],
    shopping: [],
  } : {
    food: [
      ...popularPlaces.map((place, index) => ({ ...place, address: index === 0 ? cheongdam : tokyo, stops: foodStops[index] })),
      makePlace('winter-teppan', '铁板居酒屋', 'winter-teppan', tokyo, '在这里吃过铁板烧', '#a2bbc2,#8e959b', '0.22%,-16.66%,100.18%,133.57%'),
      makePlace('winter-shavu', 'SHAVU SHAVU', 'winter-shavu', tokyo, '在这里喝奶茶', '#807555,#635b46', '-0.08%,-16.23%,100%,133.33%'),
      makePlace('winter-yakiniku', '烧肉巨无霸 别馆', 'winter-yakiniku', cheongdam, '在这里吃过烧肉', '#aa393d,#4b191a', '0%,-0.15%,100%,133.33%'),
      makePlace('winter-goshen', 'Goshen Incorporated 清潭店', 'winter-goshen', tokyo, '在这里吃过辣炒年糕', '#a56e34,#723b14', '-20.78%,-11.38%,176.42%,122.76%'),
    ],
    sights: [
      makePlace('winter-guri', 'Guri汉江市民公园', 'winter-guri', guri, '在汉江公园的拍照机位', '#929d55,#455938', '-0.55%,0%,101.09%,100.84%'),
      makePlace('winter-howon', 'Howon', 'winter-howon', '济州特别自治道 西归浦市 西归洞 277-6', '在济州岛的游行点位', '#969eab,#414548', '0%,-11.69%,100%,133.15%'),
      makePlace('winter-guri-umbrella', 'Guri汉江市民公园', 'winter-breadworks', guri, '在汉江公园的拍照机位', '#9ab3b9,#6b9ea2', '0%,-0.09%,100%,133.28%'),
    ],
    shopping: [
      makePlace('winter-ballyeodom', 'Ballyeodom', 'winter-ballyeodom', '首尔特别市 江南区 驿三洞 690-11', '同款狗咖', '#66709c,#323441', '-0.76%,-12.87%,100.51%,126.89%'),
      makePlace('winter-dodo', '陶艺工房dodo', 'winter-dodo', '首尔特别市 钟路区 楼下洞 247', '同款陶艺店', '#d4ba95,#806428', '0%,-30.62%,100%,133.33%'),
      makePlace('winter-calbee', 'Calbee', 'winter-calbee', '冲绳县那霸市牧志 3-2-2', '同款卡乐比红薯条', '#86302c,#6d1211', '-32.14%,0%,149.19%,198.92%'),
    ],
  };

  const [karina, giselle, ningning] = [
    { id: 'karina', name: '柳智敏', image: 'winter-related-karina', crop: '-36.75%,0%,147.02%,110.26%' },
    { id: 'giselle', name: '吉赛尔', image: 'winter-related-giselle', crop: '-20.63%,0.03%,148.31%,111.47%' },
    { id: 'ningning', name: '宁艺卓', image: 'winter-related-ningning', crop: '0%,-0.15%,135.74%,159.07%' },
  ];
  const related = group
    ? [karina, giselle, { id: 'winter', name: '金玟庭', image: 'artist-winter' }, ningning]
    : [{ id: 'aespa', name: 'aespa', image: 'artist-aespa' }, karina, giselle, ningning];
  for (const [category, cards] of Object.entries(places)) {
    for (const place of cards) {
      routes.set('place/' + place.id, place.name);
      favoriteCatalog.set(place.id, { ...place, category, artist: place.artist ?? '金冬天' });
    }
  }
  related.forEach(artist => routes.set('artist/' + artist.id, artist.name));
  page.querySelector('.winter-related-list').innerHTML = related.map(artist => `
    <button class="winter-related-artist" type="button" data-route="artist/${artist.id}">
      <span class="avatar avatar--${artist.id}">${photo(artist.image, artist.crop)}</span>${artist.name}
    </button>
  `).join('');

  const events = group ? [] : [
    { id: 'winter-flight', title: ['华夏航空A320机型', '包机'], note: '旼炡做机长的话，我们就包下一架飞机', venue: '飞机编号：B32AY', image: 'winter-flight', crop: '-0.2%,0%,100.09%,511.51%', date: '12/05-01/04' },
    { id: 'winter-plaza', title: ['明洞乐天巨型曲面', '77米长大屏'], note: '首位上刊的韩国女艺人', venue: '明洞乐天百货 Young Plaza', image: 'winter-young-plaza', crop: '-0.17%,-0.63%,100%,561.87%', date: '12/31-01/02' },
  ];
  events.forEach(event => routes.set('event/' + event.id, event.title.join('')));
  const eventCards = events.map(event => `
    <button class="winter-event" type="button" data-route="event/${event.id}" aria-label="${event.title.join('')}">
      ${icon(event.id + '-ticket', 'winter-event-background')}
      ${icon(event.id + '-perforation', 'winter-event-perforation')}
      <span class="winter-event-poster">${photo(event.image, event.crop)}</span>
      <span class="winter-event-copy">
        <span><span class="winter-event-title">${event.title.join('<br>')}</span><span class="winter-event-note">${event.note}</span></span>
        <span class="winter-event-venue">${event.venue}</span>
      </span>
      <span class="ticket-dates winter-event-dates">
        <span><span class="ticket-date-label">YEAR</span><span>2027</span></span>
        <span><span class="ticket-date-label">DATE</span><span>${event.date}</span></span>
      </span>
    </button>`).join('');

  const chipIcons = {
    food: group ? ['aespa-food-active', 'aespa-sights-icon', 'aespa-shopping-icon'] : ['winter-food-active', 'winter-sights-icon', 'winter-shopping-icon'],
    sights: ['winter-food-icon', 'winter-sights-active', 'winter-shopping-icon'],
    shopping: ['winter-food-icon', 'winter-shopping-sights-icon', 'winter-shopping-active'],
    events: ['winter-food-icon', 'winter-sights-icon', 'winter-shopping-icon'],
  };
  const chips = Array.from(page.querySelectorAll('[data-winter-category]'));
  const results = page.querySelector('.winter-results');
  const hero = page.querySelector('.winter-hero');
  const more = page.querySelector('.winter-more-toggle');
  const relatedPanel = page.querySelector('.winter-related');
  const follow = page.querySelector('.winter-follow');
  let category = 'food';
  let collapsed = false;

  function assetPrefix(category) {
    return group ? 'aespa-food' : 'winter-' + category;
  }

  function updateMetrics() {
    const prefix = assetPrefix(category === 'food' && collapsed ? 'scroll' : category);
    results.querySelectorAll('[data-metric]').forEach(image => {
      image.src = `assets/${prefix}-${image.dataset.metric}.svg`;
    });
  }

  function updateScroll() {
    if (page.hidden) return;
    const compact = page.dataset.expanded !== 'true' && page.scrollTop >= hero.offsetHeight - 62;
    if (compact === collapsed) return;
    collapsed = compact;
    page.classList.toggle('winter-collapsed', compact);
    updateMetrics();
  }

  function selectCategory(next) {
    category = next;
    page.dataset.winterFilter = next;
    chips.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(button.dataset.winterCategory === next));
      if (index < 3) button.querySelector('img').src = `assets/${chipIcons[next][index]}.svg`;
    });
    chips[3].querySelector('.profile-activity-icon')?.remove();
    chips[3].querySelector('img').hidden = next === 'events';
    if (next === 'events') chips[3].insertAdjacentHTML('afterbegin', '<span class="profile-activity-icon">' + icon('winter-events-active') + icon('winter-events-dash') + icon('winter-events-dash') + icon('winter-events-dash') + '</span>');
    const prefix = assetPrefix(next);
    results.innerHTML = (next === 'events' ? eventCards : places[next].map(place => {
      const [top, bottom] = place.stops.split(',');
      const pressed = favoritePlaces.has(place.id);
      return `
        <article class="winter-place" style="--card-top:${top};--card-bottom:${bottom}">
          <button class="winter-place-main" type="button" data-route="place/${place.id}" aria-label="${place.name}">
            <span class="winter-place-photo">${photo(place.image, place.crop)}</span>
            <span class="winter-place-details">
              <span>
                <span class="winter-place-name">${place.name}</span>
                <span class="winter-place-address">${place.address}</span>
              </span>
              <span class="winter-place-note">${place.artist ?? '金冬天'}<br>${place.note}</span>
            </span>
          </button>
          <button class="winter-place-save" type="button" data-place-save="${place.id}" data-unsaved-icon="${prefix}-star" aria-label="收藏 ${place.name}" aria-pressed="${pressed}">
            ${icon(pressed ? 'bookmark-filled' : `${prefix}-star`)}
          </button>
          <div class="winter-place-metrics">
            <span><img src="assets/${prefix}-view.svg" data-metric="view" alt="">16k</span>
            <span><img src="assets/${prefix}-pin.svg" data-metric="pin" alt="">0.5k</span>
          </div>
        </article>`;
    }).join('')) || `<p class="page-empty" role="status">${next === 'events' ? '暂无活动' : '暂无足迹'}</p>`;
    updateMetrics();
    page.scrollTop = Math.min(page.scrollTop, hero.offsetHeight - 62);
  }

  function setExpanded(expanded) {
    page.scrollTop = 0;
    page.dataset.expanded = String(expanded);
    more.setAttribute('aria-expanded', String(expanded));
    more.querySelector('span').textContent = expanded ? '收起' : '展开查看更多';
    more.querySelector('img').src = expanded ? 'assets/winter-collapse.svg' : group ? 'assets/aespa-expand.svg' : 'assets/winter-expand.svg';
    relatedPanel.hidden = !expanded;
    updateScroll();
  }

  page.addEventListener('scroll', updateScroll, { passive: true });
  page.addEventListener('click', event => {
    const chip = event.target.closest('[data-winter-category]');
    if (chip) selectCategory(chip.dataset.winterCategory);
  });
  more.addEventListener('click', () => setExpanded(relatedPanel.hidden));
  follow.addEventListener('click', () => {
    const followed = follow.getAttribute('aria-pressed') !== 'true';
    follow.setAttribute('aria-pressed', String(followed));
    follow.querySelector('span').textContent = followed ? '已关注' : '关注';
    follow.querySelector('img').hidden = followed;
    onFollowChange(followed);
  });

  selectCategory('food');
  setExpanded(false);
  return {
    capture: () => ({ category, expanded: !relatedPanel.hidden, scrollTop: page.scrollTop }),
    restore(view = { category: 'food', expanded: false, scrollTop: 0 }) {
      setExpanded(view.expanded);
      selectCategory(view.category);
      page.scrollTop = view.scrollTop;
      updateScroll();
    },
  };
}
