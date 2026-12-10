const opening = document.getElementById("opening");
const main = document.getElementById("main");
const letter = document.getElementById("letter");

// MEMBUAT BINTANG
const stars = document.getElementById("stars");

for (let i = 0; i < 80; i++) {
    const star = document.createElement("div");

    star.style.position = "absolute";
    star.style.width = "2px";
    star.style.height = "2px";
    star.style.background = "white";
    star.style.borderRadius = "50%";

    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";

    stars.appendChild(star);
}

// MEMBUAT BUNGA
const flowers = document.getElementById("flowers");

const flowerPositions = [
    {x: 50, y: 15, r: -20},
    {x: 100, y: 5, r: 10},
    {x: 150, y: 20, r: 20},
    {x: 190, y: 50, r: 30},
    {x: 30, y: 60, r: -35},
    {x: 80, y: 45, r: -10},
    {x: 130, y: 55, r: 15},
    {x: 170, y: 80, r: 25},
    {x: 110, y: 100, r: 0}
];

flowerPositions.forEach((pos, index) => {

    const stem = document.createElement("div");
    stem.className = "flower-stem";

    stem.style.left = pos.x + "px";
    stem.style.transform = `rotate(${pos.r}deg)`;
    stem.style.animationDelay = index * 0.2 + "s";

    const head = document.createElement("div");
    head.className = "flower-head";

    stem.appendChild(head);

    const leaf = document.createElement("div");
    leaf.className = "leaf";

    leaf.style.left = index % 2 === 0 ? "-30px" : "5px";
    leaf.style.top = "90px";

    stem.appendChild(leaf);

    flowers.appendChild(stem);
});

// MEMBUKA HADIAH
function openGift() {

    opening.style.opacity = "0";

    setTimeout(() => {
        opening.style.display = "none";
        main.classList.add("show");
    }, 800);

}

// MEMBUKA SURAT
function openLetter() {
    letter.classList.add("active");
}

// MENUTUP SURAT
function closeLetter() {
    letter.classList.remove("active");
}