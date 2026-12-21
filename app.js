const config = window.SITE_CONFIG;
const email = document.querySelector("#email-link");
email.href = "mailto:" + config.email;
email.textContent = config.email + " ↗";
document.querySelector("#github-link").href = config.socials.github;
document.querySelector("#bilibili-link").href = config.socials.bilibili;

const activity = document.querySelector(".activity");
const statusText = document.querySelector("[role=status]");
const buttons = document.querySelectorAll(".controls button");
let day = "3";
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
    if (!button.dataset.day) {
      statusText.textContent = "同步中断，保留上次的周" + (day === "3" ? "三" : "四") + "下午日程。";
      return;
    }
    day = button.dataset.day;
    activity.style.gridColumn = day;
    statusText.textContent = day === "3"
      ? "报名已通过，志愿服务出现在周三下午。"
      : "活动改到周四下午，周三的旧日程已移除。";
  });
}

const canvas = document.querySelector("#terrain");
const context = canvas.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const mobile = matchMedia("(max-width: 680px)");
let width, height, animation;
let pointer = 0.7;
let target = pointer;
let visible = false;

function draw(time) {
  context.clearRect(0, 0, width, height);
  pointer += (target - pointer) * 0.08;
  const phase = reduced.matches ? 0 : time / 3400;
  const left = mobile.matches ? 0 : 0.45;
  const stroke = context.createLinearGradient(width * left, 0, width, 0);
  stroke.addColorStop(0, mobile.matches ? "#d7ff4688" : "#d7ff4600");
  stroke.addColorStop(0.34, "#b5dc48");
  stroke.addColorStop(0.75, "#e0ff70");
  stroke.addColorStop(1, "#9bc73e");
  context.strokeStyle = stroke;
  context.lineWidth = 1;
  context.fillStyle = "#101410";
  // Draw ridgelines back to front, hiding the parts behind the next hill.
  for (let row = 0; row < 72; row++) {
    const depth = row / 72;
    context.beginPath();
    for (let x = 0; x <= width + 4; x += 4) {
      const u = x / width;
      const peak = (mobile.matches ? 0.53 : 0.73) + 0.12 * (pointer - 0.6);
      const distance = (u - peak) * (mobile.matches ? 3 : 5);
      const ridge = Math.exp(-(distance ** 2));
      const wave = Math.sin(distance * 5 + depth * 7 + phase) * 0.068
        + Math.sin(distance * 9 - depth * 4 + phase) * 0.022;
      const y = height * (0.52 + depth * 0.41 - ridge * (0.36 - depth * 0.3)
        + wave + Math.sin(depth * 6 + distance * 2) * 0.06);
      context.lineTo(x, y);
    }
    context.stroke();
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    context.fill();
  }
  if (visible && !reduced.matches) animation = requestAnimationFrame(draw);
}

function resize() {
  cancelAnimationFrame(animation);
  const ratio = Math.min(devicePixelRatio, 2);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  draw(performance.now());
}

canvas.addEventListener("pointermove", event => { target = event.offsetX / width; });
canvas.addEventListener("pointerdown", event => { target = event.offsetX / width; });
canvas.addEventListener("pointerleave", () => { target = 0.7; });
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  resize();
}).observe(canvas);
new ResizeObserver(resize).observe(canvas);
reduced.addEventListener("change", resize);
