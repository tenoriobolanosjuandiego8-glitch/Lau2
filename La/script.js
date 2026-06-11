/* ==========================
BOTON DE MUSICA
========================== */

const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("music");

musicBtn.addEventListener("click", () => {


if (music.paused) {

    music.play();

    musicBtn.innerHTML = "❤️ Sonando";

} else {

    music.pause();

    musicBtn.innerHTML = "🎵 Nuestra Canción";

}


});

/* ==========================
CARTA
========================== */

const envelope =
document.getElementById("openLetter");

envelope.addEventListener("click", () => {


envelope.classList.toggle("active");

});

/* ==========================
CONTADOR
========================== */

/*
CAMBIA ESTA FECHA
POR LA FECHA ESPECIAL
*/

const startDate =
new Date("2025-09-06 2:50:00");

function updateCounter(){


const now = new Date();

const diff = now - startDate;

const days =
Math.floor(diff/(1000*60*60*24));

const hours =
Math.floor(diff/(1000*60*60)%24);

const minutes =
Math.floor(diff/(1000*60)%60);

const seconds =
Math.floor(diff/1000%60);

document.getElementById("counter")
.innerHTML =
`${days} días ${hours} horas ${minutes} minutos ${seconds} segundos`;


}

setInterval(updateCounter,1000);

updateCounter();

/* ==========================
ESTRELLAS
========================== */

for(let i=0;i<80;i++){


let star =
document.createElement("div");

star.className = "star";

star.innerHTML = "✦";

star.style.left =
Math.random()*100+"vw";

star.style.top =
Math.random()*100+"vh";

star.style.animationDuration =
(1+Math.random()*3)+"s";

document.body.appendChild(star);

}

/* ==========================
PETALOS
========================== */

for(let i=0;i<40;i++){


let petal =
document.createElement("div");

petal.className = "petal";

petal.innerHTML = "🌸";

petal.style.left =
Math.random()*100+"vw";

petal.style.animationDuration =
(6+Math.random()*8)+"s";

petal.style.animationDelay =
Math.random()*5+"s";

document.body.appendChild(petal);


}

/* ==========================
ARBOL DE CORAZONES
========================== */

const tree =
document.getElementById("heartTree");

const emojis = [

"❤️",
"💖",
"💕",
"💗",
"💓",
"💘",
"💝"

];

for(let i=0;i<120;i++){


let heart =
document.createElement("div");

heart.className = "heart";

heart.innerHTML =
emojis[
Math.floor(
Math.random()*emojis.length
)
];

const x =
Math.random()*320;

const y =
Math.random()*320;

heart.style.left =
x+"px";

heart.style.top =
y+"px";

heart.style.animationDuration =
(2+Math.random()*3)+"s";

tree.appendChild(heart);


}

/* ==========================
CORAZONES FLOTANTES
========================== */

setInterval(()=>{


let heart =
document.createElement("div");

heart.innerHTML = "❤️";

heart.style.position = "fixed";

heart.style.left =
Math.random()*100+"vw";

heart.style.bottom = "-30px";

heart.style.fontSize =
(15+Math.random()*20)+"px";

heart.style.pointerEvents =
"none";

heart.style.zIndex = "999";

document.body.appendChild(heart);

let pos = -30;

let anim = setInterval(()=>{

    pos += 2;

    heart.style.bottom =
    pos+"px";

    heart.style.opacity =
    1 - pos/700;

    if(pos > 700){

        clearInterval(anim);

        heart.remove();

    }

},20);


},800);

/* ==========================
EFECTO BRILLO FOTOS
========================== */

const photos =
document.querySelectorAll(".photo");

photos.forEach(photo=>{


photo.addEventListener("mouseenter",()=>{

    photo.style.boxShadow =
    "0 0 40px #ff8fc7";

});

photo.addEventListener("mouseleave",()=>{

    photo.style.boxShadow =
    "none";

});

});

/* ==========================
MENSAJE FINAL
========================== */

console.log(
"❤️ Para Laura ❤️"
);