class LoopingTrack {
  constructor(track, { start = 0, centered = false } = {}) {
    this.track = track;
    this.centered = centered;
    this.inset = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    const originals = Array.from(track.children);
    this.size = originals.length;
    this.middle = 2 * this.size;

    // Two copies on each side leave room for native scrolling and momentum.
    const copy = () => originals.map(item => {
      const duplicate = item.cloneNode(true);
      duplicate.setAttribute('aria-hidden', 'true');
      const buttons = duplicate.matches('button') ? [duplicate] : duplicate.querySelectorAll('button');
      buttons.forEach(button => { button.tabIndex = -1; });
      return duplicate;
    });
    track.prepend(...copy(), ...copy());
    track.append(...copy(), ...copy());
    this.items = Array.from(track.children);
    this.jump(this.position(this.middle + start));

    track.addEventListener('scroll', () => {
      this.recenter(false);
      if (!('onscrollend' in track)) {
        clearTimeout(this.scrollTimer);
        this.scrollTimer = setTimeout(() => this.recenter(true), 120);
      }
    }, { passive: true });
    track.addEventListener('scrollend', () => this.recenter(true));
    track.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      this.step(event.key === 'ArrowRight' ? 1 : -1);
    });
    this.addMouseDrag();
  }

  position(index) {
    const item = this.items[index];
    const inset = this.centered
      ? (this.track.clientWidth - item.offsetWidth) / 2
      : this.inset;
    return item.offsetLeft - inset;
  }

  nearest() {
    const left = this.track.scrollLeft;
    let closest = 0;
    let distance = Infinity;
    for (let index = 0; index < this.items.length; index++) {
      const offset = Math.abs(this.position(index) - left);
      if (offset < distance) {
        closest = index;
        distance = offset;
      }
    }
    return closest;
  }

  jump(left) {
    const previous = this.track.scrollLeft;
    this.track.classList.add('loop-jumping');
    this.track.scrollTo({ left, behavior: 'instant' });
    if (this.drag?.moved) this.drag.offset += this.track.scrollLeft - previous;
    cancelAnimationFrame(this.restoreSnap);
    this.restoreSnap = requestAnimationFrame(() => this.track.classList.remove('loop-jumping'));
  }

  recenter(settled) {
    if (settled && this.drag?.moved) return;
    const left = this.track.scrollLeft;
    const start = this.position(this.middle);
    const end = this.position(this.middle + this.size);
    const period = end - start;
    const min = settled ? start - 0.5 : this.position(this.size);
    const max = settled ? end - 0.5 : this.position(this.middle + this.size * 2);
    if (period <= 0 || (left >= min && left < max)) return;

    // Shift by a whole period. The visible cards stay in the same positions.
    const offset = Math.round(left - start);
    this.jump(start + ((offset % period + period) % period));
  }

  goTo(index) {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    this.track.scrollTo({ left: this.position(index), behavior });
  }

  reset() {
    this.jump(this.position(this.middle));
  }

  step(direction) {
    this.recenter(true);
    this.goTo(this.nearest() + direction);
  }

  addMouseDrag() {
    const track = this.track;
    let suppressClick = false;
    track.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      suppressClick = false;
      const scale = track.getBoundingClientRect().width / track.offsetWidth;
      this.drag = { start: event.clientX, offset: track.scrollLeft, scale, moved: false };
    });

    track.addEventListener('pointermove', event => {
      const drag = this.drag;
      if (!drag || !event.buttons) return;
      const delta = event.clientX - drag.start;
      if (!drag.moved && Math.abs(delta) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        track.classList.add('dragging');
        track.setPointerCapture(event.pointerId);
      }
      track.scrollLeft = drag.offset - delta / drag.scale;
      this.recenter(false);
    });

    const endDrag = () => {
      const moved = this.drag?.moved;
      this.drag = undefined;
      if (!moved) return;
      suppressClick = true;
      const nearest = this.nearest();
      track.classList.remove('dragging');
      this.goTo(nearest);
      if (Math.abs(track.scrollLeft - this.position(nearest)) < 1) this.recenter(true);
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('lostpointercapture', endDrag);
    track.addEventListener('dragstart', event => event.preventDefault());
    track.addEventListener('click', event => {
      if (!suppressClick || event.detail === 0) return;
      event.stopPropagation();
      suppressClick = false;
    }, true);
  }
}
