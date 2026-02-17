let defaultStudents = [
"محمد","محمود","ابراهيم","فارس",
"مصطفي","مروان","مازن","كريم","معاذ","أمجد"
];

let students = JSON.parse(localStorage.getItem("students")) || defaultStudents;
let stats = JSON.parse(localStorage.getItem("stats")) || {};

students.forEach(s => { if(!stats[s]) stats[s]=0; });

const canvas=document.getElementById("wheel");
const ctx=canvas.getContext("2d");
let startAngle=0;
let arc=2*Math.PI/students.length;
let spinning=false;

function saveData(){
localStorage.setItem("students",JSON.stringify(students));
localStorage.setItem("stats",JSON.stringify(stats));
}

function drawWheel(){
ctx.clearRect(0,0,450,450);
arc=2*Math.PI/students.length;

for(let i=0;i<students.length;i++){
let angle=startAngle+i*arc;

ctx.beginPath();
ctx.fillStyle=`hsl(${i*35},80%,55%)`;
ctx.moveTo(225,225);
ctx.arc(225,225,225,angle,angle+arc);
ctx.fill();

ctx.save();
ctx.fillStyle="#fff";
ctx.translate(
225+Math.cos(angle+arc/2)*140,
225+Math.sin(angle+arc/2)*140
);
ctx.rotate(angle+arc/2+Math.PI/2);
ctx.fillText(students[i],-30,0);
ctx.restore();
}
}

function spin(){
if(spinning || students.length===0) return;
spinning=true;
document.getElementById("spinSound").play();

let spinAngle=Math.random()*10+15;
let spinTime=0;
let spinTotal=4000;

function rotate(){
spinTime+=30;
if(spinTime>=spinTotal){
stop();
return;
}
startAngle+=spinAngle*Math.PI/180;
drawWheel();
requestAnimationFrame(rotate);
}
rotate();
}

function stop(){
spinning=false;

let degrees=startAngle*180/Math.PI+90;
let arcd=arc*180/Math.PI;
let index=Math.floor((360-degrees%360)/arcd);
let winner=students[index];

stats[winner]++;
saveData();
updateStats();
showResult(winner,index);
}

function showResult(name,index){
document.getElementById("result").innerText="✨ تم اختيار: "+name;
document.getElementById("winSound").play();
createConfetti();

document.getElementById("actions").innerHTML=`
<button onclick="removeStudent(${index})">حذف من العجلة</button>
<button onclick="keepStudent()">إبقاء الاسم</button>
`;
}

function removeStudent(i){
students.splice(i,1);
saveData();
drawWheel();
document.getElementById("actions").innerHTML="";
}

function keepStudent(){
document.getElementById("actions").innerHTML="";
}

function updateStats(){
let list=document.getElementById("statsList");
list.innerHTML="";
for(let s in stats){
list.innerHTML+=`<li>${s} : ${stats[s]} مرة</li>`;
}
}

function resetAll(){
localStorage.clear();
location.reload();
}

function togglePresentation(){
document.body.classList.toggle("presentation");
}

function createConfetti(){
for(let i=0;i<120;i++){
let c=document.createElement("div");
c.className="confetti";
c.style.left=Math.random()*100+"%";
c.style.background=`hsl(${Math.random()*360},100%,50%)`;
c.style.animationDuration=(Math.random()*2+2)+"s";
document.body.appendChild(c);
setTimeout(()=>c.remove(),3000);
}
}

/* نجوم */
for(let i=0;i<150;i++){
let star=document.createElement("div");
star.className="star";
star.style.top=Math.random()*100+"%";
star.style.left=Math.random()*100+"%";
document.querySelector(".stars").appendChild(star);
}

updateStats();
drawWheel();
