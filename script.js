const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  const requestedInquiry = new URLSearchParams(window.location.search).get("inquiry");
  const inquiryField = contactForm.querySelector("#inquiry");
  if (inquiryField && [...inquiryField.options].some((option) => option.value === requestedInquiry)) {
    inquiryField.value = requestedInquiry;
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent =
      "Message sending is not connected yet. Your message has not been sent. Connect this form to an inbox before launch.";
    formStatus.hidden = false;
  });
}

document.querySelectorAll(".site-header").forEach((header) => {
  const nav = header.querySelector(".primary-nav");
  if (!nav || header.querySelector(".menu-toggle")) return;

  const toggle = document.createElement("button");
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Open navigation");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = '<span></span><span></span><span></span>';
  header.append(toggle);

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("open", open);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }
  });
});

const demoContent = {
  freight: {
    source: "09:12 · Operator note",
    sourceText: "Box cleared, released to carrier for afternoon pickup.",
    context: "Container exception",
    event: "09:40 · EDI status event",
    eventText: "Status: customs hold applied.",
    flag: "Needs review: status contradiction",
  },
  service: {
    source: "14:07 · Service summary",
    sourceText: "Referral approved once identification is verified.",
    context: "Public-service update",
    event: "14:21 · Case record",
    eventText: "Identity verification remains pending.",
    flag: "Needs review: condition omitted",
  },
  finance: {
    source: "09:30 · Approved policy",
    sourceText: "Settlement below $25,000 requires evidence for the exception.",
    context: "Regulated review",
    event: "10:05 · Summary request",
    eventText: "Approval confirmed without the required exception evidence.",
    flag: "Needs review: evidence conflict",
  },
};

const demoButtons = Array.from(document.querySelectorAll(".demo-tab"));

const activateDemo = (button) => {
    const content = demoContent[button.dataset.demo];
    if (!content) return;
    document.querySelectorAll("[data-demo-source]").forEach((node) => (node.textContent = content.source));
    document.querySelectorAll("[data-demo-source-text]").forEach((node) => (node.textContent = content.sourceText));
    document.querySelectorAll("[data-demo-context]").forEach((node) => (node.textContent = content.context));
    document.querySelectorAll("[data-demo-event]").forEach((node) => (node.textContent = content.event));
    document.querySelectorAll("[data-demo-event-text]").forEach((node) => (node.textContent = content.eventText));
    document.querySelectorAll("[data-demo-flag]").forEach((node) => (node.textContent = content.flag));
    document.querySelectorAll(".demo-tab").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    const visual = document.querySelector(".hero-visual");
    visual?.classList.remove("demo-refresh");
    window.requestAnimationFrame(() => visual?.classList.add("demo-refresh"));
    document.querySelectorAll(".analysis-stages span").forEach((stage, index) => {
      stage.classList.remove("active");
      window.setTimeout(() => stage.classList.add("active"), index * 180);
      window.setTimeout(() => stage.classList.remove("active"), 900 + index * 180);
    });
};

demoButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateDemo(button);
  });
});

let activeDemoIndex = 0;
let demoTimer;
const startDemoRotation = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || demoButtons.length < 2) return;
  demoTimer = window.setInterval(() => {
    activeDemoIndex = (activeDemoIndex + 1) % demoButtons.length;
    activateDemo(demoButtons[activeDemoIndex]);
  }, 5200);
};

demoButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    activeDemoIndex = index;
    window.clearInterval(demoTimer);
    startDemoRotation();
  });
});

startDemoRotation();

const workflowContent = {
  ingest: {
    number: "01",
    title: "Ingest and align",
    text: "Normalise timestamped notes and records, then link messages to the same entity and event.",
  },
  compose: {
    number: "02",
    title: "Compose and score",
    text: "Represent grammatical roles and compare consistency, intent equivalence, and drift against a prior or expected state.",
  },
  review: {
    number: "03",
    title: "Review with evidence",
    text: "Show the source words, reason, uncertainty, and model version so an analyst can confirm or dismiss the flag.",
  },
};

document.querySelectorAll(".workflow-tab").forEach((button) => {
  button.addEventListener("click", () => {
    const detail = document.querySelector("#workflow-detail");
    const content = workflowContent[button.dataset.workflow];
    if (!detail || !content) return;
    detail.innerHTML = `<span>${content.number}</span><h3>${content.title}</h3><p>${content.text}</p>`;
    document.querySelectorAll(".workflow-tab").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  });
});

document.querySelectorAll(".card-expand").forEach((button) => {
  button.addEventListener("click", () => {
    const detail = button.nextElementSibling;
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    if (detail) detail.hidden = !open;
    const icon = button.querySelector("span");
    if (icon) icon.textContent = open ? "−" : "+";
  });
});

const revealTargets = document.querySelectorAll(
  ".why-grid article, .feature-list article, .application-card, .tech-steps article, .use-case-list article, .meaning-network"
);

const semanticField = document.querySelector(".semantic-field");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (semanticField instanceof HTMLCanvasElement && !reducedMotion) {
  const context = semanticField.getContext("2d");
  const points = Array.from({ length: 34 }, (_, index) => ({
    x: ((index * 73) % 101) / 101,
    y: ((index * 47) % 97) / 97,
    radius: index % 7 === 0 ? 2.5 : 1.25,
    drift: index % 3 === 0 ? 0.00018 : -0.00012,
  }));

  const resizeField = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const bounds = semanticField.getBoundingClientRect();
    semanticField.width = Math.round(bounds.width * ratio);
    semanticField.height = Math.round(bounds.height * ratio);
    context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  let frame = 0;
  let animationVisible = true;
  const drawField = (time) => {
    if (!context) return;
    if (!animationVisible || document.hidden) {
      window.requestAnimationFrame(drawField);
      return;
    }
    const width = semanticField.clientWidth;
    const height = semanticField.clientHeight;
    context.clearRect(0, 0, width, height);
    const positions = points.map((point) => ({
      ...point,
      px: point.x * width + Math.sin(time * point.drift + point.x) * 18,
      py: point.y * height + Math.cos(time * point.drift + point.y) * 14,
    }));

    for (let index = 0; index < positions.length; index += 1) {
      const current = positions[index];
      for (let candidate = index + 1; candidate < positions.length; candidate += 1) {
        const next = positions[candidate];
        const distance = Math.hypot(current.px - next.px, current.py - next.py);
        if (distance < 165) {
          context.beginPath();
          context.moveTo(current.px, current.py);
          context.lineTo(next.px, next.py);
          context.strokeStyle = `rgba(83, 207, 197, ${0.13 * (1 - distance / 165)})`;
          context.lineWidth = 0.8;
          context.stroke();
        }
      }
    }

    positions.forEach((point, index) => {
      context.beginPath();
      context.arc(point.px, point.py, point.radius, 0, Math.PI * 2);
      context.fillStyle = index % 9 === 0 ? "rgba(191, 224, 255, .75)" : "rgba(91, 225, 200, .6)";
      context.fill();
    });

    frame += 1;
    window.setTimeout(() => window.requestAnimationFrame(drawField), frame % 2 === 0 ? 16 : 18);
  };

  resizeField();
  window.addEventListener("resize", resizeField, { passive: true });
  new IntersectionObserver(([entry]) => {
    animationVisible = entry.isIntersecting;
  }, { rootMargin: "100px" }).observe(semanticField);
  window.requestAnimationFrame(drawField);
}

const hero = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero-visual");

if (hero && heroVisual && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.transform = `perspective(1200px) rotateX(${y * -2.2}deg) rotateY(${x * 3}deg) translateZ(0)`;
  }, { passive: true });

  hero.addEventListener("pointerleave", () => {
    heroVisual.style.transform = "";
  });
}

const initHeroWave = async () => {
  const heroElement = document.querySelector(".hero");
  const canvas = document.querySelector(".wave-network-canvas");
  if (!heroElement || !(canvas instanceof HTMLCanvasElement) || reducedMotion) return;

  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.165.0/build/three.module.js");
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x071a30, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x071a30, 0.055);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 7.5, 18);
    camera.lookAt(0, -1.2, -2);

    const isCompact = window.innerWidth < 700;
    const columns = isCompact ? 24 : 46;
    const rows = isCompact ? 16 : 28;
    const geometry = new THREE.PlaneGeometry(24, 13, columns - 1, rows - 1);
    geometry.rotateX(-Math.PI * 0.58);

    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x54ddd1,
      wireframe: true,
      transparent: true,
      opacity: isCompact ? 0.13 : 0.17,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, wireMaterial);
    mesh.position.set(0, -2.6, -5);
    mesh.rotation.z = -0.08;
    scene.add(mesh);

    const particleCount = isCompact ? 180 : 420;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSeeds = new Float32Array(particleCount);
    for (let index = 0; index < particleCount; index += 1) {
      particlePositions[index * 3] = (Math.random() - 0.5) * 25;
      particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 9;
      particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
      particleSeeds[index] = Math.random();
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x9ae9df,
      size: isCompact ? 0.055 : 0.075,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const linePositions = [];
    const basePositions = geometry.attributes.position.array;
    for (let row = 0; row < rows - 1; row += 1) {
      for (let column = 0; column < columns - 1; column += 1) {
        if ((row + column) % 5 !== 0) continue;
        const first = (row * columns + column) * 3;
        const right = (row * columns + column + 1) * 3;
        const down = ((row + 1) * columns + column) * 3;
        linePositions.push(
          basePositions[first], basePositions[first + 1], basePositions[first + 2],
          basePositions[right], basePositions[right + 1], basePositions[right + 2],
          basePositions[first], basePositions[first + 1], basePositions[first + 2],
          basePositions[down], basePositions[down + 1], basePositions[down + 2],
        );
      }
    }
    const networkGeometry = new THREE.BufferGeometry();
    networkGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const networkMaterial = new THREE.LineBasicMaterial({
      color: 0x75c7ff,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const networkLines = new THREE.LineSegments(networkGeometry, networkMaterial);
    networkLines.position.copy(mesh.position);
    networkLines.rotation.copy(mesh.rotation);
    scene.add(networkLines);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event) => {
      const bounds = heroElement.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.7;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.35;
    };
    heroElement.addEventListener("pointermove", onPointerMove, { passive: true });

    let visible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { rootMargin: "120px" });
    visibilityObserver.observe(heroElement);

    const clock = new THREE.Clock();
    const resize = () => {
      const bounds = heroElement.getBoundingClientRect();
      renderer.setSize(bounds.width, bounds.height, false);
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const animate = () => {
      if (!visible || document.hidden) {
        renderer.setAnimationLoop(null);
        window.setTimeout(() => renderer.setAnimationLoop(animate), 250);
        return;
      }

      const elapsed = clock.getElapsedTime();
      const positions = geometry.attributes.position;
      for (let index = 0; index < positions.count; index += 1) {
        const x = positions.getX(index);
        const y = positions.getY(index);
        const waveA = Math.sin(x * 0.55 + elapsed * 0.72) * 0.42;
        const waveB = Math.cos(y * 0.72 - elapsed * 0.48) * 0.28;
        const radial = Math.sin(Math.hypot(x, y) * 0.55 - elapsed * 0.8) * 0.16;
        positions.setZ(index, waveA + waveB + radial);
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();

      particles.rotation.y = elapsed * 0.018;
      particles.position.y = Math.sin(elapsed * 0.22) * 0.22;

      mesh.rotation.x += ((-pointerY * 0.08) - mesh.rotation.x) * 0.018;
      mesh.rotation.y += (pointerX * 0.12 - mesh.rotation.y) * 0.018;
      networkLines.rotation.copy(mesh.rotation);

      camera.position.x += (pointerX - camera.position.x * 0.05) * 0.012;
      camera.position.y += (7.5 - pointerY - camera.position.y) * 0.018;
      camera.lookAt(0, -1.2, -2);

      renderer.render(scene, camera);
    };

    heroElement.classList.add("webgl-ready");
    renderer.setAnimationLoop(animate);
  } catch (error) {
    console.warn("IntentQ WebGL network could not initialize.", error);
  }
};

initHeroWave();

const scrollProgress = document.querySelector(".scroll-progress span");
if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  }, { passive: true });
}

const header = document.querySelector(".home-page .site-header");
if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 80);
  }, { passive: true });
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((target) => target.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach((target) => observer.observe(target));
}
