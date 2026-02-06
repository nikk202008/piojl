
let started=false;
const music=document.getElementById("music");

function startExperience(){
if(started) return;
started=true;
music.play();
next(2);
}

function next(n){
document.querySelector(".active").classList.remove("active");
const target=document.getElementById("s"+n);
target.classList.add("active");

if(n===4){
const name=document.getElementById("name").value||"My Love";
document.getElementById("finalText").innerText="For "+name+" ❤️";
}
}

function petal(){
const p=document.createElement("span");
p.innerText="🌸";
p.style.left=Math.random()*100+"vw";
p.style.animationDuration=6+Math.random()*5+"s";
document.getElementById("petals").appendChild(p);
setTimeout(()=>p.remove(),12000);
}
setInterval(petal,400);
