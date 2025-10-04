const player = document.getElementById("player");
const gameArea = document.getElementById("gameArea");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");

let score = 0;
let timeLeft = 120;
let playerX = 240, playerY = 240;
const speed = 12;
let enemies = [];
let dangers = [];
let stars = [];

const enemyCount = 20;
const dangerCount = 3;
const starCount = 5;
const enemySpeed = 3;

// تحريك اللاعب
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && playerY > 0) playerY -= speed;
  if (e.key === "ArrowDown" && playerY < 475) playerY += speed;
  if (e.key === "ArrowLeft" && playerX > 0) playerX -= speed;
  if (e.key === "ArrowRight" && playerX < 475) playerX += speed;
  player.style.left = playerX + "px";
  player.style.top = playerY + "px";
});

// spawn أعداء
function spawnEnemy() {
  for (let i=0;i<enemyCount;i++){
    let enemy = document.createElement("div");
    enemy.classList.add("enemy");
    enemy.style.left = Math.floor(Math.random() * 480) + "px";
    enemy.style.top = Math.floor(Math.random() * 480) + "px";
    gameArea.appendChild(enemy);
    enemies.push({el: enemy, dx: (Math.random()*enemySpeed*2-enemySpeed), dy: (Math.random()*enemySpeed*2-enemySpeed)});
  }
}

// spawn مربعات خطرة
function spawnDanger() {
  for (let i=0;i<dangerCount;i++){
    let d = document.createElement("div");
    d.classList.add("danger");
    d.style.left = Math.floor(Math.random() * 480) + "px";
    d.style.top = Math.floor(Math.random() * 480) + "px";
    gameArea.appendChild(d);
    dangers.push({el: d, dx: (Math.random()*2-1), dy: (Math.random()*2-1)});
  }
}

// spawn نجوم ذهبية
function spawnStars() {
  for (let i=0;i<starCount;i++){
    let s = document.createElement("div");
    s.classList.add("star");
    s.style.left = Math.floor(Math.random() * 485) + "px";
    s.style.top = Math.floor(Math.random() * 485) + "px";
    gameArea.appendChild(s);
    stars.push(s);
  }
}

// تحديث حركة الدوائر والمربعات
function updateEnemies() {
  for (let e of enemies.concat(dangers)) {
    let x = parseFloat(e.el.style.left);
    let y = parseFloat(e.el.style.top);
    x += e.dx;
    y += e.dy;

    if (x <= 0 || x >= 480) e.dx *= -1;
    if (y <= 0 || y >= 480) e.dy *= -1;

    e.el.style.left = x + "px";
    e.el.style.top = y + "px";

    if (isCollide(player, e.el)) {
      endGame("💀 خسرت! لمست عدو | نقاطك: " + score);
    }
  }

  // نجوم
  for (let i=stars.length-1;i>=0;i--){
    if (isCollide(player, stars[i])) {
      score += 10;
      player.style.background = "yellow";
      setTimeout(()=>player.style.background="lime",200);
      stars[i].remove();
      stars.splice(i,1);
    }
  }
}

// تحقق من الاصطدام
function isCollide(a,b){
  const ar = a.getBoundingClientRect();
  const br = b.getBoundingClientRect();
  return !(ar.top > br.bottom || ar.bottom < br.top || ar.left > br.right || ar.right < br.left);
}

// تحديث اللعبة
function gameLoop(){
  updateEnemies();
  score++;
  scoreEl.textContent = score;
}

// المؤقت
let timer = setInterval(()=>{
  timeLeft--;
  timeEl.textContent = timeLeft;
  if(timeLeft<=0) endGame("⏳ انتهى الوقت! | نقاطك: " + score);
},1000);

function endGame(msg){
  clearInterval(timer);
  clearInterval(loop);
  alert(msg);
  location.reload();
}

// بدء اللعبة
spawnEnemy();
spawnDanger();
spawnStars();
let loop = setInterval(gameLoop,60);
