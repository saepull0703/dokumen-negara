const scene1 = document.getElementById("scene1");
const scene2 = document.getElementById("scene2");
const scene3 = document.getElementById("scene3");

const stayBtn = document.getElementById("stayBtn");
const travelBtn = document.getElementById("travelBtn");
const backBtn = document.getElementById("backBtn");

const scroll = document.getElementById("scroll");
const scrollText = document.getElementById("scrollText");

const rocket = document.getElementById("rocket");
const bgm = document.getElementById("bgm");

const message =
`Heh kamu! Iya kamu 🫵🫵

Ngapain si milih diem?

Eek lu malah milih diem 😭

Udah ngikut aja...

Elah sulit amat 😮‍💨`;

stayBtn.onclick = () => {

scene1.classList.remove("active");
scene2.classList.add("active");

setTimeout(()=>{

scroll.classList.add("open");

let i = 0;

let typing = setInterval(()=>{

scrollText.textContent += message[i] || "";

i++;

if(i > message.length){

clearInterval(typing);

}

},30);

},300);

};

backBtn.onclick = () => {

scene2.classList.remove("active");
scene1.classList.add("active");

scroll.classList.remove("open");

scrollText.textContent = "";

};

travelBtn.onclick = () => {

bgm.play().catch(()=>{});

rocket.style.display="block";

rocket.classList.add("launch");

setTimeout(()=>{

scene1.classList.remove("active");
scene3.classList.add("active");

buildSpace();

},3200);

};

function buildSpace(){

createStars();
createPhotos();
createWords();

}

function createStars(){

for(let i=0;i<250;i++){

let star = document.createElement("div");

star.className = "star";

star.style.left =
Math.random()*100+"%";

star.style.top =
Math.random()*100+"%";

scene3.appendChild(star);

}

}

function createPhotos(){

const photos = [
"1.jpg",
"2.jpg",
"3.jpg",
"4.jpg",
"5.jpg"
];

for(let orbit=0; orbit<4; orbit++){

let ring =
document.createElement("div");

ring.className="orbit";

ring.style.width =
(420+orbit*120)+"px";

ring.style.height =
(420+orbit*120)+"px";

ring.style.animation =
(orbit%2
? "spinB"
: "spinA")
+
" "
+
(18+orbit*6)
+
"s linear infinite";

let total =
2 +
Math.floor(Math.random()*2);

for(let j=0;j<total;j++){

let img =
document.createElement("img");

img.className="photo";

img.src=
photos[
Math.floor(
Math.random()*photos.length
)
];

img.style.left=
(50+Math.random()*30)+"%";

img.style.top=
(Math.random()*20)+"%";

img.style.transform=
`rotate(${Math.random()*40-20}deg)`;

ring.appendChild(img);

}

scene3.appendChild(ring);

}

}

function createWords(){

const words=[

"klean orang² setres makasehh",
"diliat liat lu, pahit juga",
"hahay,anjay,slebew",
"planetnya takut njir ama 2 se joli ini👽",
"jadwalin main kek✒️",
"elah gabut bat, sumpah 🗿",
"thanks yak, nyempetin buka ginian",
"Senyummu mahal quenn🧏🏻‍♂️",
"Jangan lupa bahagia 🌸",
"kadang gendeng sendiri nanggepin klean😭"

];

words.forEach(text=>{

let w =
document.createElement("div");

w.className="word";

w.textContent=text;

w.style.left=
Math.random()*90+"%";

w.style.top=
Math.random()*90+"%";

scene3.appendChild(w);

let dx =
(Math.random()*2-1)*0.3;

let dy =
(Math.random()*2-1)*0.3;

setInterval(()=>{

let x =
parseFloat(w.style.left);

let y =
parseFloat(w.style.top);

x += dx;
y += dy;

if(x<0 || x>95)
dx*=-1;

if(y<0 || y>95)
dy*=-1;

w.style.left=x+"%";
w.style.top=y+"%";

},30);

});

}
