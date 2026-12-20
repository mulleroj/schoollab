// One visible-time clock for the three hero instruments. All times are in seconds.
const turn = Math.PI * 2;
const cruise = -turn / 76;
const nominal = 9.18;
const random = (low: number, high: number) => low + Math.random() * (high - low);
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => x * x * (3 - 2 * x);

export type GlobeFrame = {
  compact: boolean;
  yaw: number;
  tilt: number;
  phase: number;
  light: number;
  seconds: number;
  volts: number;
};

// Both strings share the measured voltage. Only a falling needle adds short dips.
export function bulbBrightness(volts: number, speed: number, seconds: number) {
  const steady = clamp(volts / nominal) ** 2;
  const falling = smooth(clamp((-speed - .04) / .8));
  const dip = (.5 - .5 * Math.cos(turn * seconds * 1.8)) ** 3;
  return .28 + .72 * steady * (1 - .68 * falling * dip);
}

function meter(hero: HTMLElement) {
  const needle = hero.querySelector<SVGGElement>(".needle");
  let sky: HTMLElement | null = null;
  let seconds = 0;
  let volts = 0, speed = 0;
  let previous = nominal, target = nominal, changeAt = 1.4, duration = 0;

  function paint() {
    // The porcelain scale spans 136 degrees from 0 to 12 V.
    if (needle) needle.style.transform = "rotate(" + (volts * 136 / 12 - 68).toFixed(3) + "deg)";
    if (sky) sky.style.setProperty("--bulb-light", bulbBrightness(volts, speed, seconds).toFixed(3));
    return volts;
  }

  return {
    syncLights() {
      sky = hero.querySelector<HTMLElement>(".winter-sky");
      paint();
    },
    resetTarget() {
      previous = target = nominal;
      changeAt = 1.4;
      duration = 0;
    },
    settle(on: boolean) {
      volts = on ? nominal : 0;
      speed = 0;
      return paint();
    },
    tick(on: boolean, t: number, dt: number) {
      seconds = t;
      if (on && t >= changeAt + duration) {
        previous = target;
        changeAt = t;
        duration = random(1.2, 3.2);
        // Keep small excursions between the broader changes in load.
        target = random(7.16, 10.34);
        if (Math.abs(previous - target) < .55) target = previous > 8.75 ? random(7.3, 8) : random(9.5, 10.2);
      }
      const mix = duration ? smooth(clamp((t - changeAt) / duration)) : 0;
      const demand = on && t >= .12 ? previous + (target - previous) * mix : 0;
      // Damped moving-coil movement, with a more heavily damped return to zero.
      // Bound the integration step even when the display skips a frame.
      const steps = Math.ceil(dt * 120);
      for (let i = 0; i < steps; i++) {
        const h = dt / steps;
        speed += ((demand - volts) * 112 - (on ? 12 : 21.2) * speed) * h;
        volts = Math.max(0, volts + speed * h);
      }
      return paint();
    },
  };
}

function circuits(hero: HTMLElement) {
  const paths = Array.from(hero.querySelectorAll<SVGPathElement>(".charge path"));
  const pulses = new Map<SVGPathElement, { start: number; duration: number; reverse: boolean }>();
  let next = 0;
  let last = -1;
  let reverse = false;

  function clear() {
    for (const path of pulses.keys()) {
      path.classList.remove("live-pulse");
      path.style.removeProperty("opacity");
      path.style.removeProperty("stroke-dashoffset");
    }
    pulses.clear();
    next = 1.78;
  }

  function tick(t: number, volts: number) {
    // CSS sends the original three groups through first (last one ends at 1.65 s).
    const load = clamp((volts - 7) / 3.5);
    if (t >= next && paths.length) {
      const index = (last + 1 + Math.floor(Math.random() * (paths.length - 1))) % paths.length;
      const path = paths[index];
      if (!pulses.has(path)) {
        reverse = !reverse;
        path.classList.add("live-pulse");
        pulses.set(path, { start: t, duration: random(.95, 1.45) - load * .22, reverse });
        last = index;
      }
      next = t + random(.42, .94) - load * .17;
    }
    for (const [path, pulse] of pulses) {
      const u = clamp((t - pulse.start) / pulse.duration);
      path.style.strokeDashoffset = (14 - 100 * (pulse.reverse ? 1 - u : u)).toFixed(2);
      // Some paths start underneath the face. Keep the exposed outer part luminous.
      const envelope = smooth(clamp(Math.min(u, 1 - u) * 5));
      path.style.opacity = (envelope * (.8 + load * .2)).toFixed(3);
      if (u === 1) {
        path.classList.remove("live-pulse");
        pulses.delete(path);
      }
    }
  }

  return { clear, tick };
}

// CSS owns flight, delivery and fusion timing. The active-time clock below
// is sampled only on state changes, never on a frame tick or a timeout.
function projectEnergy(grid: HTMLElement) {
  const node = grid.querySelector<HTMLElement>(".core-node")!;
  const rail = node.parentElement!;
  const charge = node.querySelector<HTMLElement>(".core-charge")!;
  const word = node.querySelector<HTMLElement>(".core-word")!;
  const cards = Array.from(grid.querySelectorAll<HTMLElement>(".project-portal"));
  const wide = matchMedia("(min-width: 761px)");
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  const english = (card: HTMLElement) => !!card.closest(".zone-english");
  const row = (card: HTMLElement) => card.previousElementSibling ? 1 : -1;
  let remaining = [...cards];
  let last: HTMLElement[] = [];
  let target: HTMLElement;
  let position = 0;
  let phase: "idle" | "flight" | "transfer" | "split" = "idle";
  let pending = false;
  let elapsed = 0;
  let started: number | null = null;
  let splitAt = random(41000, 62000);
  let untilBridge = Math.floor(random(3, 7));
  let hover: HTMLElement | null = null;
  let hoverSince = 0;

  function release() {
    hover = null;
    node.style.removeProperty("--pull-x");
    node.style.removeProperty("--pull-y");
    node.style.removeProperty("--lean");
  }

  function attract(event: PointerEvent) {
    if (started === null || !mouse.matches || !wide.matches || event.pointerType !== "mouse" || phase === "split") return;
    const card = (event.target as Element).closest<HTMLElement>(".project-portal");
    if (card !== hover) {
      hover = card;
      hoverSince = performance.now();
    }
    if (phase !== "flight") return;
    const box = node.getBoundingClientRect();
    const dx = event.clientX - box.left - box.width / 2;
    const dy = event.clientY - box.top - box.height / 2;
    const distance = Math.hypot(dx, dy);
    const pull = Math.max(0, 1 - distance / 116);
    node.style.setProperty("--pull-x", `${dx * pull * .21}px`);
    node.style.setProperty("--pull-y", `${dy * pull * .36}px`);
    node.style.setProperty("--lean", `${dx * pull * .45}deg`);
  }

  function fly() {
    if (!remaining.length) remaining = [...cards];
    const choices = remaining.filter(card => !last.includes(card));
    const receivers = choices.filter(card => !english(card));
    const bridge = wide.matches && untilBridge <= 0 && last.length === 1 && english(last[0]) && receivers.length > 0;
    const candidates = bridge ? receivers : choices;
    target = hover && candidates.includes(hover) && performance.now() - hoverSince > 900
      ? hover : candidates[Math.floor(Math.random() * candidates.length)];
    const next = row(target);
    if (bridge) {
      word.textContent = next === 1 ? "LIGHT" : "CURRENT";
      node.toggleAttribute("data-bridge", true);
      untilBridge = Math.floor(random(5, 9));
    }
    const sameRow = position === next;
    const detour = bridge || Math.random() < (sameRow ? .65 : .2);
    const duration = detour ? random(1450, 2050) : sameRow ? random(520, 960) : random(880, 1680);
    const rest = position && Math.random() < .35 ? random(380, 950) : 0;

    node.style.setProperty("--from", String(position));
    node.style.setProperty("--to", String(next));
    // Cross the other stop without firing, or drift briefly on the same row.
    const via = detour ? (sameRow ? -next : next) * random(1.13, 1.36) : next * random(.48, .8);
    node.style.setProperty("--via", String(via));
    node.style.setProperty("--flight", `${duration}ms`);
    node.style.setProperty("--rest", `${rest}ms`);
    node.dataset.flight = detour || sameRow ? "turn" : "direct";
    position = next;
    phase = "flight";
  }

  // The core keeps time even when its destination is outside the viewport.
  // Cache the chosen signal so scrolling never rerolls it or changes the route.
  const signals = new Map<HTMLElement, { duration: number; intensity: number; reach: number }>();
  const offscreen = new Set<HTMLElement>();

  function clearCard(card: HTMLElement) {
    card.removeAttribute("data-receiving");
    delete card.parentElement!.dataset.beam;
  }

  function displaySignal(card: HTMLElement, entering = false) {
    const signal = signals.get(card);
    if (!signal || offscreen.has(card)) return;
    const list = card.parentElement!;
    list.style.setProperty("--beam-time", `${signal.duration}ms`);
    list.style.setProperty("--intensity", String(signal.intensity));
    list.style.setProperty("--reach", String(signal.reach));
    list.dataset.beam = row(card) < 0 ? "top" : "bottom";
    card.toggleAttribute("data-receiving", true);

    if (!entering) return;
    // On re-entry use the original animation start, not the next paint time.
    const clock = (phase === "split" ? node : charge).getAnimations().find(animation =>
      animation instanceof CSSAnimation && (animation.animationName === "core-catch" || animation.animationName === "core-split")
    );
    if (!clock) return;
    for (const animation of list.getAnimations({ subtree: true })) {
      if (!(animation instanceof CSSAnimation) || animation.timeline !== document.timeline) continue;
      if (animation.animationName === "tap" || animation.animationName === "strike") continue;
      if (clock.startTime != null && clock.playState === "running") animation.startTime = clock.startTime;
      else animation.currentTime = clock.currentTime;
    }
  }

  const cardsInView = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      const card = target as HTMLElement;
      if (isIntersecting) {
        if (offscreen.delete(card)) displaySignal(card, true);
      } else {
        offscreen.add(card);
        if (signals.has(card)) clearCard(card);
      }
    }
  }, { rootMargin: "32px" });
  cards.forEach(card => cardsInView.observe(card));

  function send(card: HTMLElement, duration: number) {
    signals.set(card, { duration, intensity: random(.82, 1), reach: random(1.02, 1.13) });
    displaySignal(card);
  }

  function transfer() {
    delete node.dataset.flight;
    node.removeAttribute("data-bridge");
    word.textContent = "";
    node.style.removeProperty("--pull-x");
    node.style.removeProperty("--pull-y");
    node.style.removeProperty("--lean");
    const duration = Math.round(random(1300, 1850));
    send(target, duration);
    node.style.setProperty("--beam-time", `${duration}ms`);
    node.dataset.source = english(target) ? "english" : "electro";
    remaining.splice(remaining.indexOf(target), 1);
    last = [target];
    untilBridge--;
    phase = "transfer";
  }

  // Split only at a bag boundary. Opposite rows give each twin its own
  // destination, and neither the previous nor the next visit repeats a card.
  function split(now: number) {
    release();
    const side = english(last[0]) ? -row(last[0]) : row(last[0]);
    last = cards.filter(card => row(card) === (english(card) ? side : -side));
    rail.style.setProperty("--side", String(side));
    rail.style.setProperty("--origin", String(position));
    rail.toggleAttribute("data-split", true);
    grid.toggleAttribute("data-pair", true);
    for (const card of last) send(card, 1400);
    splitAt = now + random(41000, 62000);
    phase = "split";
  }

  function clearTransfer() {
    for (const card of last) clearCard(card);
    signals.clear();
    delete node.dataset.source;
    if (phase === "split") {
      rail.removeAttribute("data-split");
      grid.removeAttribute("data-pair");
      position = 0;
    }
  }

  function advance() {
    pending = false;
    if (phase === "flight") transfer();
    else {
      if (phase !== "idle") clearTransfer();
      const now = elapsed + (started === null ? 0 : performance.now() - started);
      if (wide.matches && !remaining.length && now >= splitAt) split(now);
      else fly();
    }
  }

  function finished(event: AnimationEvent) {
    const arrived = phase === "flight" && event.target === node &&
      (event.animationName === "core-travel" || event.animationName === "core-turn");
    const delivered = phase === "transfer" && event.target === charge && event.animationName === "core-catch";
    const merged = phase === "split" && event.target === node && event.animationName === "core-split";
    if (!arrived && !delivered && !merged) return;
    if (grid.hasAttribute("data-running")) advance();
    else pending = true;
  }

  function configure(enabled: boolean, running: boolean) {
    grid.toggleAttribute("data-running", running);
    if (running && started === null) started = performance.now();
    if (!running && started !== null) {
      elapsed += performance.now() - started;
      started = null;
      release();
    }
    if (!enabled) {
      if (phase === "transfer" || phase === "split") clearTransfer();
      delete node.dataset.flight;
      node.removeAttribute("data-bridge");
      word.textContent = "";
      node.style.removeProperty("--to");
      position = 0;
      phase = "idle";
      pending = false;
    } else if (running && (phase === "idle" || pending)) advance();
  }

  grid.addEventListener("animationend", finished);
  grid.addEventListener("pointermove", attract, { passive: true });
  grid.addEventListener("pointerleave", release);
  return {
    configure,
    destroy() {
      cardsInView.disconnect();
      grid.removeEventListener("animationend", finished);
      grid.removeEventListener("pointermove", attract);
      grid.removeEventListener("pointerleave", release);
      configure(false, false);
    },
  };
}

export function startLab(surface: HTMLCanvasElement, render: (frame: GlobeFrame) => void, resizeCanvas: (compact: boolean) => void) {
  const hero = surface.closest<HTMLElement>(".hero")!;
  const projects = hero.closest(".site-shell")?.querySelector<HTMLElement>(".zones-grid");
  const energy = projects && projectEnergy(projects);
  let projectsVisible = false;
  const dial = meter(hero);
  const traces = circuits(hero);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const mobile = matchMedia("(max-width: 760px), (pointer: coarse)");
  // Start small only on constrained phones. Otherwise keep full detail unless
  // sustained frame misses show that the device cannot keep up.
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const constrained = navigator.hardwareConcurrency <= 4 || (memory !== undefined && memory <= 4);
  let compact = mobile.matches && constrained;
  let slowFrames = 0;
  function applyQuality() {
    hero.toggleAttribute("data-compact", compact);
    resizeCanvas(compact);
  }
  function viewportChanged() {
    compact = mobile.matches && constrained;
    applyQuality();
    refresh();
  }
  // On mobile wait for the first intersection before allocating the canvas.
  // The controls are ready immediately, even while the first layout is pending.
  let powered = false, paused = false, visible = !mobile.matches;
  let request = 0, last = 0, lastTick = 0;
  let age = 0, seconds = 0, phase = 0, light = 0, volts = 0;
  let angle = 0, velocity = 0, manual = 0;
  let x = 0, y = 0, destX = 0, destY = 0;

  function schedule() {
    if (!request && visible && !document.hidden) request = requestAnimationFrame(update);
  }

  function suspend() {
    if (request) cancelAnimationFrame(request);
    request = last = lastTick = 0;
    slowFrames = 0;
  }

  function syncProjects() {
    const enabled = powered && !reduced.matches;
    energy?.configure(enabled, enabled && projectsVisible && !document.hidden && !paused);
  }

  function refresh() {
    suspend();
    hero.toggleAttribute("data-suspended", !visible || document.hidden || paused || reduced.matches);
    syncProjects();
    schedule();
  }

  function settle() {
    age = powered ? 2.53 : 1.5;
    light = phase = powered ? 1 : 0;
    velocity = 0;
    volts = dial.settle(powered);
    traces.clear();
  }

  function update(now: number) {
    request = 0;
    if (!visible || document.hidden) return;
    const still = reduced.matches || (paused && powered);
    const moving = Math.abs(destX - x) + Math.abs(destY - y) > .003 || Math.abs(manual) > .001;
    const startup = powered && age < 2.53;
    const running = !still && (powered || age < 1.5 || moving);
    // Keep fast movement responsive. Steady rotation only travels about 11 canvas units/s.
    const responsive = startup || moving || !powered;
    const interval = 1000 / (!mobile.matches && responsive ? 60 : 30);
    if (running && last && now - lastTick < interval - 1) {
      schedule();
      return;
    }
    if (mobile.matches && !compact && running && last) {
      slowFrames = now - last > 44 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames >= 8) {
        compact = true;
        applyQuality();
      }
    }
    const dt = last ? Math.min(.09, (now - last) / 1000) : 0;
    last = now;
    lastTick = lastTick ? Math.min(now, Math.max(now - interval * .5, lastTick + interval)) : now;

    if (!still && (powered || age < 1.5)) {
      age += dt;
      volts = dial.tick(powered, age, dt);
      if (powered) {
        const oldPhase = phase;
        phase = clamp((age - .88) / 1.65);
        light = clamp(phase * 3);
        seconds += dt;
        // Apply just the increment of the initial Atlantic sweep so switching
        // off mid-sweep never resets the position or a manual turn.
        const sweep = (u: number) => -.8 * (1 - Math.cos(turn * u)) + .15 * u;
        const delta = sweep(phase) - sweep(oldPhase) + cruise * smooth(phase) * dt;
        angle += delta;
        if (dt) velocity = delta / dt;
        traces.tick(age, volts);
      } else {
        velocity *= Math.exp(-dt * 6);
        angle += velocity * dt;
        light = Math.max(0, light - dt * 1.55);
        if (age >= 1.5) settle();
      }
    }

    const ease = still ? 1 : 1 - Math.exp(-dt / .105);
    if (moving || !dt) {
      x += (destX - x) * ease;
      y += (destY - y) * ease;
      hero.style.setProperty("--look-x", x.toFixed(3));
      hero.style.setProperty("--look-y", y.toFixed(3));
    }
    const step = still || Math.abs(manual) <= .001 ? manual : manual * ease * .64;
    angle += step;
    manual -= step;
    if (angle > turn || angle < -turn) angle %= turn;

    render({ compact, yaw: angle - .04 + x * .49, tilt: .41 + y * .2, phase, light, seconds, volts });
    if (running) schedule();
    else suspend();
  }

  function point(event: PointerEvent) {
    if (!fine.matches || reduced.matches || paused || event.pointerType === "touch") return;
    const bounds = hero.getBoundingClientRect();
    destX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    destY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    schedule();
  }

  function leave() {
    if (paused) return;
    destX = destY = 0;
    schedule();
  }

  function preference() {
    if (reduced.matches) {
      x = y = destX = destY = 0;
      angle += manual;
      manual = 0;
      settle();
    }
    refresh();
  }

  const resize = new ResizeObserver(() => {
    if (visible) resizeCanvas(compact);
    refresh();
  });
  const view = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === projects) {
        projectsVisible = entry.isIntersecting;
        syncProjects();
      } else {
        visible = entry.isIntersecting;
        if (visible) applyQuality();
        refresh();
      }
    }
  });
  view.observe(hero);
  if (projects) view.observe(projects);
  if (visible) applyQuality();
  resize.observe(surface);
  mobile.addEventListener("change", viewportChanged);
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", preference);
  hero.addEventListener("pointermove", point);
  hero.addEventListener("pointerleave", leave);
  settle();
  refresh();

  return {
    configure(on: boolean, freeze: boolean) {
      dial.syncLights();
      paused = freeze;
      if (freeze) {
        destX = x;
        destY = y;
        manual = 0;
      }
      if (powered !== on) {
        powered = on;
        age = phase = 0;
        dial.resetTarget();
        if (powered) traces.clear();
        if (reduced.matches || (paused && on)) settle();
      }
      refresh();
    },
    rotate() {
      manual -= turn / 4;
      schedule();
      return ((Math.round(-(angle + manual) * 4 / turn) % 4) + 4) % 4;
    },
    destroy() {
      suspend();
      resize.disconnect();
      view.disconnect();
      energy?.destroy();
      mobile.removeEventListener("change", viewportChanged);
      hero.removeAttribute("data-compact");
      document.removeEventListener("visibilitychange", refresh);
      reduced.removeEventListener("change", preference);
      hero.removeEventListener("pointermove", point);
      hero.removeEventListener("pointerleave", leave);
    },
  };
}
