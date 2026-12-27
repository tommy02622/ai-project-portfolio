const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
function toggle(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = () => toggle(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) toggle(false);
});
const detection = [
  ["작업자", 31.4, 87.9, 89.3, 92.2],
  ["지게차", 19.2, 80.8, 82.4, 73.8],
  ["개구부", 23.5, 64.7, 80, 78.6],
  ["굴착기", 26.1, 65.2, 85.7, 100],
  ["덤프트럭", 33.3, 66.7, 66.7, 72.7],
  ["넘어짐", 19, 83.5, 34.9, 88],
];
const tokens = [
  [
    ["캐시 없음", 112351, 0, 53],
    ["고정", 94379, 83, 76],
    ["키워드", 84329, 129, 86],
    ["ML 동적", 86821, 117, 80],
  ],
  [
    ["캐시 없음", 112351, 0, 53],
    ["고정", 102178, 47, 60],
    ["키워드", 94509, 82, 71],
    ["ML 동적", 95685, 76, 66],
  ],
];
function bindSwitch(id, renderer) {
  const wrap = document.getElementById(id);
  if (!wrap) return;
  const chart = document.getElementById(id + "-result");
  const buttons = wrap.querySelectorAll("button");
  buttons.forEach((btn, k) =>
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      chart.innerHTML = renderer(k);
    }),
  );
}
const bars = (name, a, b) =>
  `<div class="stat"><span>${name}</span><div><i style="width:${a}%"></i><i style="width:${b}%"></i></div><span>${a}% → <b>${b}%</b></span></div>`;
const tokenBars = (data) =>
  data
    .map(
      ([label, tokens, hits, correct]) =>
        `<div class="token"><div>${label}</div><div><i style="width:${(100 * tokens) / 112351}%"></i></div><strong>${tokens.toLocaleString("en-US")}</strong><span>${hits}</span><span>${correct}</span></div>`,
    )
    .join("");
bindSwitch("detection", (n) =>
  detection.map((row) => bars(row[0], row[1 + n * 2], row[2 + n * 2])).join(""),
);
bindSwitch("tokens", (n) => {
  document.getElementById("saving").textContent =
    "고정 대비 ML 토큰 " + (100 * (1 - tokens[n][3][1] / tokens[n][1][1])).toFixed(2) + "% 절감";
  document.getElementById("explain").textContent = n
    ? "저장된 답변 없이 시작해 적격한 새 답변만 쌓았습니다. 처음 501건을 처리하며 고정 방식은 47회, ML 방식은 76회 재사용했습니다."
    : "기존 상담 이력 188건에서 저장 조건을 만족한 31개로 시작했습니다. 이를 처음부터 생성해야 한다면 별도로 40,886토큰이 더 듭니다.";
  return (
    '<div class="token tokenhead"><span>정책</span><span></span><span>토큰</span><span>적중</span><span>일치</span></div>' +
    tokenBars(tokens[n])
  );
});
