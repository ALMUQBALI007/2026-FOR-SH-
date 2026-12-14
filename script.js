// ===== الصور والانميشن=====
const memories = [
  { date: "9/ 7 / 2025", image: "images/1.png" },
  { date: "15 / 8 / 2025", image: "images/2.jpeg" },
  { date: "17 / 10 / 2025", image: "images/3.PNG" },
  { date: "20 / 3 / 2025", image: "images/4.jpg" },
  { date: "21 / 3 / 2025", image: "images/5.jpeg" },
  { date: "23 / 10 / 2025", image: "images/6.JPG" },
  { date: "صورة لك", image: "images/7.PNG" },
    { date: "😟  اسف شيحة   ", image: "images/8.PNG" },

];

// انميشن القلوب
function dropHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.style.left = Math.random() * 95 + "vw";
    heart.style.fontSize = 14 + Math.random() * 22 + "px";
    heart.style.animationDuration = 3 + Math.random() * 3 + "s";
    heart.style.animationDelay = Math.random() * 1.5 + "s";
    heart.addEventListener("animationend", () => heart.remove());
    document.body.appendChild(heart);
  }
}

// بناء بطاقات الألبوم
const album = document.getElementById("album");
if (album) {
  memories.forEach((memory) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.innerHTML = `
      <span class="card-inner">
        <span class="face front">
          <span class="date">${memory.date}</span>
          <span class="hint">Turn over</span>
        </span>
        <span class="face back">
          <img src="${memory.image}" alt="ذكرى ${memory.date}">
        </span>
      </span>`;
    // اللمس في الجوال
    card.addEventListener("click", (event) => {
      if (!window.matchMedia("(hover: hover)").matches || event.detail === 0) {
        card.classList.toggle("flipped");
      }
    });
    album.appendChild(card);
  });
}

// رسالة الترحيب عند تحميل الصفحة (onload)
window.onload = function () {
  const welcome = document.getElementById("welcome");
  if (!welcome) return;

  welcome.classList.add("show");
  dropHearts(30);

  document.getElementById("enterBtn").addEventListener("click", () => {
    welcome.classList.remove("show");
  });
};

// انتقال ناعم بين الصفحات
document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => (window.location.href = link.getAttribute("href")), 400);
  });
});

// لما ترجع بزر "رجوع" تظهر الصفحة من جديد
window.addEventListener("pageshow", () => document.body.classList.remove("leaving"));
