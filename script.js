const $=sel=>document.querySelector(sel);
const app=document.getElementById("app");

function shuffle(a){return a.sort(()=>Math.random()-.5);}

let sections=[],secIndex=0,student="",selectedIndex=null;

function renderStart(){
app.innerHTML=`<div class="card">
<h2>Enter Your Name to Begin</h2>
<input id="name" type="text" placeholder="Type your full name"/>
<button class="start-btn" id="go">Start Test</button>
</div>`;
$("#go").onclick=()=>{
 student=$("#name").value.trim();
 if(!student)return;
 sections=[
  {title:"Vocabulary",data:shuffle(window.VOCAB_BANK),i:0,correct:0},
  {title:"Comprehension",data:shuffle(window.COMP_BANK),i:0,correct:0},
  {title:"Cloze",data:shuffle(window.CLOZE_BANK),i:0,correct:0}
 ];
 secIndex=0;
 renderQ();
};
}

function renderQ(){
let s=sections[secIndex],q=s.data[s.i];
selectedIndex=null;
let total=s.data.length;
let num=s.i+1;
let pct=Math.round((num/total)*100);

app.innerHTML=`<div class="card">
<div class="progress-container">
<div class="progress-text">${s.title} – Question ${num} of ${total}</div>
<div class="progress-bar" style="width:${pct}%"></div>
</div>
<h2>${s.title}</h2>
<p>${q.q}</p>
<div id="choices"></div>
<button class="submit" id="sub">Submit</button>
<button class="next" id="n" style="display:none">Next</button>
</div>`;

q.choices.forEach((c,i)=>{
 let b=document.createElement("button");
 b.className="choice";
 b.textContent=c;
 b.onclick=()=>{
   selectedIndex=i;
   document.querySelectorAll('.choice').forEach(x=>x.classList.remove('selected'));
   b.classList.add('selected');
 };
 $("#choices").appendChild(b);
});

$("#sub").onclick=submit;
$("#n").onclick=nextQ;
}

function submit(){
let s=sections[secIndex],q=s.data[s.i];
if(selectedIndex===null)return;
let buttons=document.querySelectorAll('.choice');
buttons.forEach((b,i)=>{
 if(i===q.answer)b.classList.add('correct');
 else if(i===selectedIndex && selectedIndex!==q.answer)b.classList.add('wrong');
 b.disabled=true;
});
if(selectedIndex===q.answer)s.correct++;
$("#sub").style.display="none";
$("#n").style.display="inline-block";
}

function nextQ(){
let s=sections[secIndex];
s.i++;
if(s.i>=s.data.length){
 secIndex++;
 if(secIndex>=sections.length)return renderResults();
}
renderQ();
}

function renderResults(){
let out=`<div class="card"><h2>Results</h2>`;
sections.forEach(s=>{
 let total=s.data.length;
 let pct=Math.round((s.correct/total)*100);
 let grade="";
 if(pct>=97)grade="A+";
 else if(pct>=93)grade="A";
 else if(pct>=90)grade="A−";
 else if(pct>=87)grade="B+";
 else if(pct>=83)grade="B";
 else if(pct>=80)grade="B−";
 else if(pct>=77)grade="C+";
 else if(pct>=73)grade="C";
 else if(pct>=70)grade="C−";
 else if(pct>=67)grade="D+";
 else if(pct>=63)grade="D";
 else if(pct>=60)grade="D−";
 else grade="F";

 out+=`<p>${s.title}: ${s.correct}/${total} (${pct}%) – ${grade}</p>`;
});
out+=`</div>`;
app.innerHTML=out;
}

renderStart();
