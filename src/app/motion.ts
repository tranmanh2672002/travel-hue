// Keep native scrolling for reduced motion and for pages taller than the viewport.
export function setupMotion(root: HTMLElement, select: (n: number) => void) {
  const slides = Array.from(root.querySelectorAll("section"));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    current = 0,
    target = 0,
    wheelSum = 0,
    lastWheel = 0;
  let dragFrame = 0,
    dragGoal = 0,
    lastDragTime = 0;
  let touch:
    | { y: number; x: number; start: number; offset: number; dragging: boolean }
    | undefined;
  // Read layout only when the viewport, fonts or slide content change size.
  let h = 0,
    lastY = NaN;
  const boxes = slides.map(() => ({ top: 0, height: 0, near: false }));
  function measure() {
    h = root.clientHeight;
    slides.forEach((slide, i) => {
      boxes[i].top = slide.offsetTop;
      boxes[i].height = slide.offsetHeight;
    });
    lastY = NaN;
    paint();
  }
  function paint() {
    const y = root.scrollTop;
    if (!h || lastY === y) return;
    lastY = y;
    const coverVisible = y < boxes[0].height;
    slides[0].classList.toggle("arrive", coverVisible);
    let active = 0;
    boxes.forEach((box, i) => {
      const top = box.top - y;
      if (top <= h * 0.5) active = i;
      const near = top < h * 1.15 && top + box.height > -h * 0.15;
      const slide = slides[i];
      if (near !== box.near) {
        slide.toggleAttribute("data-near", near);
        box.near = near;
      }
      if (!near && i !== 0) return;
      // The cover's fixed clouds must stay hidden even on direct jumps.
      const diff = top > 0 ? top : Math.min(0, top + box.height - h);
      const shift = Math.max(-h, Math.min(h, diff));
      slide.style.setProperty("--shift", shift + "px");
      slide.style.setProperty("--distance", String(Math.abs(shift) / h));
    });
    if (active !== current) {
      current = active;
      select(active);
    }
  }
  // Touch events can arrive in bursts. Use only the latest position per frame.
  function followFinger(now: number) {
    dragFrame = 0;
    if (!touch?.dragging) return;
    const dt = Math.min(24, Math.max(4, now - lastDragTime));
    lastDragTime = now;
    const gap = dragGoal - root.scrollTop;
    const limit = (h * dt) / 480;
    const delta = gap * (1 - Math.exp(-dt / 32));
    root.scrollTop +=
      Math.abs(gap) < 3 ? gap : Math.max(-limit, Math.min(limit, delta));
    paint();
    if (Math.abs(dragGoal - root.scrollTop) > 0.75)
      dragFrame = requestAnimationFrame(followFinger);
  }
  function stop() {
    cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function settle() {
    stop();
    root.classList.remove("moving");
    paint();
  }
  function go(n: number, drag = false) {
    if (!slides[n]) return;
    const from = root.scrollTop,
      to = slides[n].offsetTop;
    stop();
    target = n;
    if (
      reduce.matches ||
      Math.abs(to - from) < 2 ||
      Math.abs(current - n) > 1
    ) {
      root.scrollTop = to;
      settle();
      return;
    }
    root.classList.add("moving");
    const start = performance.now();
    const duration = 830;
    function tick(now: number) {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = drag ? 1 - (1 - t) ** 2 : t * t * (3 - 2 * t);
      root.scrollTop = from + (to - from) * eased;
      paint();
      if (t < 1) frame = requestAnimationFrame(tick);
      else settle();
    }
    frame = requestAnimationFrame(tick);
  }
  function native() {
    return reduce.matches || boxes[current].height > h + 2;
  }
  function wheel(e: WheelEvent) {
    if (
      e.ctrlKey ||
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
      (!frame && native())
    )
      return;
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 160 || wheelSum * e.deltaY < 0) wheelSum = 0;
    lastWheel = now;
    if (frame) return;
    wheelSum += e.deltaY * (e.deltaMode ? 32 : 1);
    if (Math.abs(wheelSum) >= 28) {
      go(current + Math.sign(wheelSum));
      wheelSum = 0;
    }
  }
  // Ignore an entire follow-up swipe, even if it outlasts the transition.
  // Prevent native momentum from taking over during that gesture.
  let blockedSwipe = false;
  function start(e: TouchEvent) {
    blockedSwipe = e.touches.length === 1 && frame !== 0;
    if (blockedSwipe) {
      touch = undefined;
      return;
    }
    if (e.touches.length !== 1 || native()) {
      if (touch?.dragging) end();
      touch = undefined;
      return;
    }
    const p = e.touches[0];
    touch = {
      y: p.clientY,
      x: p.clientX,
      start: current,
      offset: root.scrollTop,
      dragging: false,
    };
  }
  function move(e: TouchEvent) {
    if (e.touches.length !== 1 || !e.cancelable) return;
    if (blockedSwipe || frame) {
      e.preventDefault();
      return;
    }
    if (!touch) return;
    const p = e.touches[0],
      dy = touch.y - p.clientY;
    if (!touch.dragging && Math.abs(dy) < Math.abs(touch.x - p.clientX)) return;
    e.preventDefault();
    if (!touch.dragging) {
      touch.dragging = true;
      touch.offset = root.scrollTop;
      touch.start = current;
      stop();
      root.classList.add("moving");
    }
    // Preserve fine control on short drags and soften long flicks.
    const limit = h * 0.38;
    if (!limit) return;
    dragGoal = Math.max(
      0,
      Math.min(
        boxes[slides.length - 1].top,
        touch.offset + limit * Math.tanh((dy * 0.58) / limit),
      ),
    );
    if (!dragFrame) {
      lastDragTime = performance.now();
      dragFrame = requestAnimationFrame(followFinger);
    }
  }
  function end() {
    blockedSwipe = false;
    if (touch?.dragging) {
      // A flick can end before its first frame is drawn.
      const d = dragGoal - boxes[touch.start].top;
      const step =
        Math.abs(d) > Math.min(42, root.clientHeight * 0.06) ? Math.sign(d) : 0;
      go(Math.max(0, Math.min(slides.length - 1, touch.start + step)), true);
    }
    touch = undefined;
  }
  function resize() {
    if (frame) root.scrollTop = slides[target].offsetTop;
    touch = undefined;
    settle();
  }
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(root);
  slides.forEach((slide) => observer.observe(slide));
  root.addEventListener("scroll", paint, { passive: true });
  root.addEventListener("wheel", wheel, { passive: false });
  root.addEventListener("touchstart", start, { passive: true });
  root.addEventListener("touchmove", move, { passive: false });
  root.addEventListener("touchend", end);
  root.addEventListener("touchcancel", end);
  window.addEventListener("resize", resize);
  reduce.addEventListener("change", resize);
  return {
    go,
    destroy() {
      stop();
      observer.disconnect();
      root.removeEventListener("scroll", paint);
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("touchstart", start);
      root.removeEventListener("touchmove", move);
      root.removeEventListener("touchend", end);
      root.removeEventListener("touchcancel", end);
      window.removeEventListener("resize", resize);
      reduce.removeEventListener("change", resize);
    },
  };
}
