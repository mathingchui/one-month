const envelope = document.getElementById("envelope");
const flap = document.getElementById("flap");
const ribbonH = document.getElementById("ribbonH");
const ribbonV = document.getElementById("ribbonV");
const waxSeal = document.getElementById("waxSeal");
const letterPeek = document.getElementById("letterPeek");
const opening = document.getElementById("opening");
const letterSection = document.getElementById("letterSection");
const poem = document.getElementById("poem");

const piano = document.getElementById("piano");
const chime = document.getElementById("chime");
const musicBtn = document.getElementById("musicBtn");

const cursor = document.querySelector(".cursor-light");
const sparkles = document.getElementById("sparkles");
const petals = document.getElementById("petals");
const hearts = document.getElementById("hearts");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let opened = false;
let musicPlaying = false;

const originalPoem = poem.innerText.trim();
poem.innerHTML = '<span class="caret"></span>';

//////////////////////////////////////////////////////
// CURSOR LIGHT
//////////////////////////////////////////////////////

if(!reduceMotion){
    document.addEventListener("mousemove",(e)=>{

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        const x = (e.clientX / window.innerWidth - .5) * 18;
        const y = (e.clientY / window.innerHeight - .5) * 18;

        document.querySelector(".background").style.transform =
            `translate(${x}px,${y}px) scale(1.06)`;
    });
} else {
    cursor.style.display = "none";
}

//////////////////////////////////////////////////////
// OPEN ENVELOPE
//////////////////////////////////////////////////////

function openEnvelope(){

    if(opened) return;
    opened = true;

    // tactile press
    envelope.classList.add("pressed");
    setTimeout(()=> envelope.classList.remove("pressed"), 220);

    // wax seal cracks first
    waxSeal.classList.add("cracked");

    // play chime
    chime.currentTime = 0;
    chime.volume = .8;
    chime.play().catch(()=>{});

    // ribbon unties
    setTimeout(()=>{
        ribbonH.classList.add("untie");
        ribbonV.classList.add("untie");
    }, 250);

    // letter peeks upward
    setTimeout(()=>{
        letterPeek.style.transition = "transform 1s cubic-bezier(.22,1,.36,1), opacity .6s ease";
        letterPeek.style.opacity = "1";
        letterPeek.style.transform = "translate(-50%,-70px)";
    }, 650);

    // flap opens
    setTimeout(()=>{
        flap.style.transform = "rotateX(180deg)";
    }, 900);

    // ambient particles begin
    setTimeout(()=>{
        if(!reduceMotion){
            createSparkles();
            createPetals();
        }
    }, 2000);

    // reveal letter
    setTimeout(()=>{

        opening.style.transition = "1.8s ease";
        opening.style.opacity = "0";

        setTimeout(()=>{

            opening.style.display = "none";

            letterSection.style.display = "flex";

            letterSection.animate([
                { opacity:0, transform:"translateY(90px)" },
                { opacity:1, transform:"translateY(0)" }
            ],{
                duration: reduceMotion ? 1 : 2200,
                fill:"forwards",
                easing:"cubic-bezier(.22,1,.36,1)"
            });

            typeWriter();

            piano.volume = .25;
            piano.loop = true;

            piano.play().then(()=>{
                musicPlaying = true;
                musicBtn.classList.add("playing");
            }).catch(()=>{});

        }, 1700);

    }, 3200);
}

envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (e)=>{
    if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        openEnvelope();
    }
});

//////////////////////////////////////////////////////
// TYPEWRITER
//////////////////////////////////////////////////////

function typeWriter(){

    let i = 0;
    const caret = poem.querySelector(".caret");
    const textNode = document.createTextNode("");
    poem.insertBefore(textNode, caret);

    if(reduceMotion){
        textNode.textContent = originalPoem;
        caret.remove();
        return;
    }

    function write(){
        if(i < originalPoem.length){
            textNode.textContent += originalPoem.charAt(i);
            i++;
            setTimeout(write, 26);
        } else {
            setTimeout(()=> caret.remove(), 1200);
        }
    }

    write();
}

//////////////////////////////////////////////////////
// SPARKLES
//////////////////////////////////////////////////////

function createSparkles(){

    for(let i = 0; i < 46; i++){

        const s = document.createElement("div");
        s.innerHTML = "✦";

        s.style.position = "fixed";
        s.style.color = i % 3 === 0 ? "#f3dfb8" : "#ffffff";
        s.style.fontSize = Math.random() * 13 + 7 + "px";

        s.style.left = Math.random() * 100 + "vw";
        s.style.top = Math.random() * 100 + "vh";

        s.style.opacity = Math.random() * .8;
        s.style.filter = "drop-shadow(0 0 4px rgba(255,255,255,.4))";

        s.style.animation = `twinkle ${Math.random() * 4 + 3}s infinite`;
        s.style.animationDelay = Math.random() * 3 + "s";

        sparkles.appendChild(s);
    }
}

//////////////////////////////////////////////////////
// PETALS — soft gradient petal shapes
//////////////////////////////////////////////////////

const petalColors = [
    "linear-gradient(135deg,#f7c9db,#e8859e)",
    "linear-gradient(135deg,#ffe0ec,#f2a6c4)",
    "linear-gradient(135deg,#f3dfb8,#d9b583)"
];

function spawnPetal(){

    const petal = document.createElement("div");
    petal.className = "petal-shape";

    const size = Math.random() * 14 + 12;

    petal.style.position = "fixed";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.top = "-40px";
    petal.style.width = size + "px";
    petal.style.height = size + "px";
    petal.style.background = petalColors[Math.floor(Math.random() * petalColors.length)];
    petal.style.opacity = "0";
    petal.style.boxShadow = "0 0 6px rgba(255,255,255,.15)";
    petal.style.transition = "transform 13s linear, opacity 2s ease";

    petals.appendChild(petal);

    requestAnimationFrame(()=>{
        petal.style.opacity = String(Math.random() * .5 + .35);
        petal.style.transform = `
            translateY(120vh)
            translateX(${Math.random() * 260 - 130}px)
            rotate(${Math.random() * 540}deg)
        `;
    });

    setTimeout(()=> petal.remove(), 13500);
}

function createPetals(){
    let count = 0;
    const interval = setInterval(()=>{
        spawnPetal();
        count++;
        if(count > 200) clearInterval(interval); // safety cap for long sessions
    }, 500);
}

//////////////////////////////////////////////////////
// HEART PARTICLES — CSS heart shapes
//////////////////////////////////////////////////////

if(!reduceMotion){
    setInterval(()=>{

        const h = document.createElement("div");
        h.className = "heart-shape";

        const size = Math.random() * 10 + 8;

        h.style.position = "fixed";
        h.style.left = Math.random() * 100 + "vw";
        h.style.bottom = "-20px";
        h.style.width = size + "px";
        h.style.height = size + "px";
        h.style.background = "rgba(245,175,201,.7)";
        h.style.opacity = "0";
        h.style.transition = "transform 13s linear, opacity 2s ease";

        hearts.appendChild(h);

        requestAnimationFrame(()=>{
            h.style.opacity = "1";
            h.style.transform = `translateY(-120vh) rotate(${Math.random()>.5?360:-360}deg)`;
        });

        setTimeout(()=> h.remove(), 13500);

    }, 1100);
}

//////////////////////////////////////////////////////
// MUSIC BUTTON
//////////////////////////////////////////////////////

musicBtn.addEventListener("click", ()=>{

    if(!musicPlaying){

        piano.play().then(()=>{
            musicPlaying = true;
            musicBtn.innerHTML = "♫";
            musicBtn.classList.add("playing");
        }).catch(()=>{});

    } else {

        piano.pause();
        musicPlaying = false;
        musicBtn.innerHTML = "🔇";
        musicBtn.classList.remove("playing");
    }
});

//////////////////////////////////////////////////////
// PARALLAX AMBIENT LIGHTS
//////////////////////////////////////////////////////

let mouseX = 0;
let mouseY = 0;

if(!reduceMotion){

    document.addEventListener("mousemove", (e)=>{
        mouseX = (e.clientX / window.innerWidth - .5) * 10;
        mouseY = (e.clientY / window.innerHeight - .5) * 10;
    });

    const ambientLights = document.querySelectorAll(".ambient-light");

    function animate(){

        ambientLights.forEach((el, index)=>{
            el.style.transform = `translate(${mouseX * (index + 1)}px, ${mouseY * (index + 1)}px)`;
        });

        requestAnimationFrame(animate);
    }

    animate();
}
