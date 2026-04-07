const levelSelect = document.getElementById("level-select");
const levelButtons = document.getElementById("level-buttons");
const gameArea = document.getElementById("game");
const board = document.getElementById("board");
const themeBtn = document.getElementById("theme-toggle");

let level = 1;
let moves = 0;
let size;
let cells = [];

/* =========================
   レベルボタン生成
========================= */
for (let i = 1; i <= 10; i++) {
  const btn = document.createElement("button");
  btn.textContent = `レベル ${i}`;
  btn.addEventListener("click", () => startLevel(i));
  levelButtons.appendChild(btn);
}

/* =========================
   レベル開始
========================= */
function startLevel(lv) {
  level = lv;
  levelSelect.style.display = "none";
  gameArea.style.display = "block";
  setupBoard();
}

/* =========================
   盤面セットアップ
========================= */
function setupBoard() {
  size = level + 2;
  moves = 0;
  document.getElementById("moves").textContent = `手数: ${moves}`;

  board.innerHTML = "";
  cells = [];

  board.style.gridTemplateColumns = `repeat(${size}, 60px)`;

  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.dataset.index = i;
    div.addEventListener("click", () => flip(i));
    board.appendChild(div);
    cells.push(div);
  }

  randomizeBoard();
}

/* =========================
   初期ランダム反転
========================= */
function randomizeBoard() {
  for (let i = 0; i < size; i++) {
    const r = Math.floor(Math.random() * size * size);
    flip(r, false);
  }
}

/* =========================
   反転処理
========================= */
function flip(index, countMove = true) {
  if (countMove) {
    moves++;
    document.getElementById("moves").textContent = `手数: ${moves}`;
  }

  const x = index % size;
  const y = Math.floor(index / size);

  const targets = [
    index,
    index - 1,
    index + 1,
    index - size,
    index + size
  ];

  targets.forEach(i => {
    if (i >= 0 && i < size * size) {
      const tx = i % size;
      const ty = Math.floor(i / size);

      if (Math.abs(tx - x) + Math.abs(ty - y) <= 1) {
        cells[i].classList.toggle("on");
      }
    }
  });

  checkClear();
}

/* =========================
   クリア判定
========================= */
function checkClear() {
  const allOn = cells.every(c => c.classList.contains("on"));
  const allOff = cells.every(c => !c.classList.contains("on"));

  if (allOn || allOff) {
    setTimeout(() => {
      if (confirm(`レベル${level}クリア！\n手数：${moves}\n次のレベルへ進む？`)) {
        startLevel(level + 1);
      } else {
        gameArea.style.display = "none";
        levelSelect.style.display = "block";
      }
    }, 100);
  }
}

/* =========================
   テーマ切替
========================= */
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// ページ読み込み時にテーマ復元
window.addEventListener("load", () => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
  }
});




