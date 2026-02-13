/* Müzik */
let muzikCalıyor = false;
function muzikBaslat() {
    const muzik = document.getElementById("bg-music");
    const btn = document.querySelector(".muzik-btn");

    if (!muzikCalıyor) {
        muzik.play();
        btn.innerText = "⏸ Müziği Durdur";
        muzikCalıyor = true;
    } else {
        muzik.pause();
        btn.innerText = "🎶 Müziği Aç";
        muzikCalıyor = false;
    }
}

/* Sürpriz */
function surpriz() {
    document.getElementById("surpriz-mesaj").innerText =
        "Seninle Geçirdiğim Her An Benim İçin Çok Değerli. Sana Herkesin Vereceği Hediyelerden Vermek İstemedim. El Emeği Göz Nuru Bir Site Yapmak İstedim. Umarım Bu Ufak Siteyi Beğenirsin. Seni Herşeyden Çok Seviyorum Pamuğum.❤️";

    const muzik = document.getElementById("bg-music");

    if (muzik.paused) {
        muzik.play();
        muzikCalıyor = true;
        document.querySelector(".muzik-btn").innerText = "⏸ Müziği Durdur";
    }
}

/* Foto büyüt */
function buyut(img) {
    document.getElementById("lightbox-img").src = img.src;

    const aciklama = img.getAttribute("data-aciklama") || "";
    document.getElementById("lightbox-aciklama").innerHTML =
        aciklama.replaceAll("|", "<br>");

    document.getElementById("lightbox").style.display = "flex";
}

function kapat() {
    document.getElementById("lightbox").style.display = "none";
}

/* Kalpler */
function createHeart() {
    const hearts = ["❤️","💖","💗","💕","💘","✨"];
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 20) + "px";
    heart.style.animationDuration = (6 + Math.random() * 4) + "s";

    document.getElementById("heart-layer").appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}
let kalpInterval = setInterval(createHeart, 700);

/* FINAL */
const finalYazi =
"Güzeller Güzeli Miniğim…||Kalbim Sana Ait.|Bugün, Yarın, Her Zaman…||Sonsuza Kadar || Bu Site Bitebilir || Sana Olan Sevgim || Asla Bitmez.❤️";

let yaziIndex = 0;
let yaziInterval;

function finalAc() {
    const modal = document.getElementById("final-modal");
    const metin = document.getElementById("final-metin");

    modal.style.display = "flex";
    metin.innerHTML = "";
    yaziIndex = 0;

    clearInterval(kalpInterval);

    yaziInterval = setInterval(() => {
        if (yaziIndex < finalYazi.length) {
            const k = finalYazi.charAt(yaziIndex);
            metin.innerHTML += k === "|" ? "<br>" : k;
            yaziIndex++;
        } else {
    clearInterval(yaziInterval);
    kalpPatlamasi(); // 💥❤️ FINAL ETKİ
        }

    }, 70);
}

function finalKapat() {
    document.getElementById("final-modal").style.display = "none";
    kalpInterval = setInterval(createHeart, 700);
}

/* SCROLL ANİMASYONU */
const fotolar = document.querySelectorAll(".foto");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("gorundu");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

fotolar.forEach(foto => observer.observe(foto));
function kalpPatlamasi() {
    for (let i = 0; i < 28; i++) {
        const heart = document.createElement("div");
        heart.className = "explosion-heart";
        heart.innerText = "❤️";

        heart.style.setProperty("--x", (Math.random() - 0.5) * 420 + "px");
        heart.style.setProperty("--y", (Math.random() - 0.5) * 420 + "px");

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 2600);
    }
}
