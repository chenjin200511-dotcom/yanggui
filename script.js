const loader = document.querySelector(".loader");
const loaderBar = document.querySelector(".loader__bar span");
const loaderCount = document.querySelector(".loader__count");
const cursorAura = document.querySelector(".cursor-aura");
const scrollProgress = document.querySelector(".scroll-progress span");

let progress = 0;
const loaderTimer = window.setInterval(() => {
  progress = Math.min(progress + 10, 100);
  loaderBar.style.width = `${progress}%`;
  loaderCount.textContent = String(progress).padStart(2, "0");
  if (progress >= 100) {
    window.clearInterval(loaderTimer);
    window.setTimeout(() => loader.classList.add("is-done"), 120);
  }
}, 110);

window.addEventListener("pointermove", (event) => {
  if (!cursorAura) return;
  cursorAura.classList.add("is-active");
  cursorAura.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
});

window.addEventListener("pointerleave", () => {
  cursorAura?.classList.remove("is-active");
});

const updateScrollProgress = () => {
  if (!scrollProgress) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  scrollProgress.style.height = `${Math.min(progressValue * 100, 100)}%`;
};

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".section-reveal").forEach((section) => {
  revealObserver.observe(section);
});

const tiltTarget = document.querySelector("[data-tilt]");
if (tiltTarget) {
  tiltTarget.addEventListener("pointermove", (event) => {
    const rect = tiltTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltTarget.style.transform = `rotateY(${x * 9}deg) rotateX(${y * -7}deg) translateZ(0)`;
  });
  tiltTarget.addEventListener("pointerleave", () => {
    tiltTarget.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

const modal = document.querySelector("#patternModal");
const modalTitle = document.querySelector("#modalTitle");
const modalCopy = document.querySelector("#modalCopy");
const modalImage = document.querySelector("#modalImage");

document.querySelectorAll(".pattern-card").forEach((card) => {
  card.addEventListener("click", () => {
    modalTitle.textContent = card.dataset.title;
    modalCopy.textContent = card.dataset.copy;
    modalImage.src = card.dataset.image;
    modalImage.alt = card.dataset.title;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  });
});

document.querySelectorAll("[data-close]").forEach((control) => {
  control.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
});

const ridgeData = {
  flat: {
    image: "assets/image8.jpg",
    caption: "素面平缓型：以屋面低弧线为观察重点，气质更古朴、平缓、沉静。",
  },
  painted: {
    image: "assets/image9.jpg",
    caption: "彩绘脊兽型：保留彩绘、脊兽和装饰边线，适合表现礼制与华丽层次。",
  },
  high: {
    image: "assets/image10.jpg",
    caption: "高翘简洁型：以 image10 为依据，强调高挑、分叉、挺拔与中心轴线。",
  },
};

const ridgeImage = document.querySelector("#ridgeImage");
const ridgeCaption = document.querySelector("#ridgeCaption");

document.querySelectorAll(".type-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".type-card").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    const data = ridgeData[button.dataset.ridge];
    ridgeImage.style.opacity = "0";
    window.setTimeout(() => {
      ridgeImage.src = data.image;
      ridgeCaption.textContent = data.caption;
      ridgeImage.style.opacity = "1";
    }, 180);
  });
});

const craftData = {
  rough: {
    label: "PROCESS 01",
    title: "打坯",
    image: "assets/craft-rough.png",
    alt: "打坯工序：匠人用木槌和凿刀雕出红砖初步轮廓",
    copy: "第一道工序用木槌与凿刀打出大体轮廓，砖屑飞散，层次从粗粝的红土里慢慢浮现。",
    index: 0,
  },
  polish: {
    label: "PROCESS 02",
    title: "修光",
    image: "assets/craft-polish.png",
    alt: "修光工序：匠人用刻刀修整红砖雕刻细节",
    copy: "第二道工序进入细部修整，刀锋沿着花叶、边框和浮雕转折游走，让图案从粗坯变得清晰、顺滑。",
    index: 1,
  },
  tools: {
    label: "PROCESS 03",
    title: "工具与刀法",
    image: "assets/craft-tools.png",
    alt: "工具与刀法：红砖雕刻工作台与雕刻刀具",
    copy: "第三道展示工具与刀法关系：木槌控制力道，平刀、圆刀、斜刀塑造不同的线、面、凹凸和光影。",
    index: 2,
  },
};

const craftImageWrap = document.querySelector(".craft__image");
const craftImage = document.querySelector("#craftImage");
const craftLabel = document.querySelector("#craftLabel");
const craftTitle = document.querySelector("#craftTitle");
const craftCopy = document.querySelector("#craftCopy");
const craftMeter = document.querySelectorAll(".craft__meter span");

craftImageWrap?.addEventListener("pointermove", (event) => {
  const rect = craftImageWrap.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  craftImageWrap.style.setProperty("--craft-x", `${x}%`);
  craftImageWrap.style.setProperty("--craft-y", `${y}%`);
});

document.querySelectorAll(".step").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".step").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    const data = craftData[button.dataset.step];
    craftImageWrap.classList.add("is-switching");
    window.setTimeout(() => {
      craftImage.src = data.image;
      craftImage.alt = data.alt;
      craftLabel.textContent = data.label;
      craftTitle.textContent = data.title;
      craftCopy.textContent = data.copy;
      craftMeter.forEach((item, index) => {
        item.classList.toggle("is-active", index <= data.index);
      });
      craftImageWrap.classList.remove("is-switching");
    }, 220);
  });
});
