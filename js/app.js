/* StepUp · Dalia Alotibi */
const $=id=>document.getElementById(id);const W={R:40,S:30,L:20,C:10},SN={R:"sR",S:"sS",L:"sL",C:"sC"},TOTAL=60*60;
let SIZE="quick",CODE=0,Q=[],ans=[],flags=new Set(),cur=0,left=TOTAL,tm=null,mode="exam",done=false,plays={};
function startExam(m,size){mode=m;SIZE=size||"quick";done=false;CODE=Math.floor(Math.random()*900000)+100000;Q=makeTest(SIZE,CODE);ans=Array(Q.length).fill(null);flags=new Set();cur=0;left=SIZES[SIZE].min*60;plays={};$("code").textContent="#"+CODE;
 $("intro").hidden=true;$("result").hidden=true;$("exam").hidden=false;clearInterval(tm);if(mode==="exam")tm=setInterval(tick,1000);$("clock").hidden=mode!=="exam";$("clock").textContent=String(SIZES[SIZE].min).padStart(2,"0")+":00";render();}
function tick(){left--;const m=Math.floor(left/60),s=left%60;$("clock").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;$("clock").classList.toggle("low",left<300);if(left<=0)finish();}
function esc(s){return s.replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c]))}
function render(){const q=Q[cur];$("secName").textContent=t(SN[q.s])+` · ${cur+1}/${Q.length}`;
 let ctx="";if(q.s==="R"){const P=PASSAGES[q.p];ctx=`<div class="passage"><h4>${P.t}</h4>${P.x}</div>`}
 if(q.s==="L"){const n=plays[q.p]??2;ctx=`<div class="play"><button class="btn" id="playBtn" ${n<=0&&!done?"disabled":""}>${t("play")}</button><small style="color:var(--mute)">${done?"":n+" "+t("plays")}</small></div>${done||!("speechSynthesis"in window)?`<div class="passage">${!("speechSynthesis"in window)?`<small>${t("noAudio")}</small><br>`:""}${LISTEN[q.p].x}</div>`:""}`}
 $("ctx").innerHTML=ctx;
 $("q").innerHTML=esc(q.q).replace(/\[([A-D])\]([^\[]+?)(?=\s*\[|$|\.)/g,'<span class="u">$2</span><sup>($1)</sup>');
 $("opts").innerHTML=q.o.map((o,i)=>{let c=ans[cur]===i?"sel":"";if(done||(mode==="prac"&&ans[cur]!==null)){if(i===q.a)c="ok";else if(ans[cur]===i)c="no"}return `<button class="opt ${c}" data-i="${i}"><i>${"ABCD"[i]}</i>${esc(o)}</button>`}).join("");
 $("opts").querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(done||(mode==="prac"&&ans[cur]!==null))return;ans[cur]=+b.dataset.i;render()});
 $("fb").innerHTML=(done||(mode==="prac"&&ans[cur]!==null))?`<div class="exp">💡 ${esc(q.e)}</div>`:"";
 const pb=$("playBtn");if(pb)pb.onclick=()=>speak(q.p);
 $("flag").style.borderColor=flags.has(cur)?"var(--warn)":"";$("prev").disabled=cur===0;$("next").disabled=cur===Q.length-1;
 $("grid").innerHTML=Q.map((qq,i)=>{let c=i===cur?"cur ":"";if(done)c+=ans[i]===qq.a?"ok":"no";else if(ans[i]!==null)c+="ans";if(flags.has(i))c+=" fl";return `<button class="${c}" data-i="${i}">${i+1}</button>`}).join("");
 $("grid").querySelectorAll("button").forEach(b=>b.onclick=()=>{cur=+b.dataset.i;render()});
 $("finish").hidden=done;}
function speak(id){if(!("speechSynthesis"in window))return;if(!done){plays[id]=(plays[id]??2)-1;if(plays[id]<0){plays[id]=0;return}}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(LISTEN[id].x.replace(/(Woman|Man):/g,""));u.lang="en-GB";u.rate=.95;speechSynthesis.speak(u);render();}
function finish(){clearInterval(tm);done=true;speechSynthesis&&speechSynthesis.cancel();
 const per={};Object.keys(W).forEach(s=>{const qs=Q.map((q,i)=>[q,i]).filter(([q])=>q.s===s);per[s]=qs.filter(([q,i])=>ans[i]===q.a).length/qs.length});
 const score=Math.round(Object.keys(W).reduce((a,s)=>a+per[s]*W[s],0));
 $("exam").hidden=true;$("result").hidden=false;$("sc").textContent=score;
 $("lvl").textContent=t(score>=80?"L4":score>=65?"L3":score>=50?"L2":"L1");
 $("bars").innerHTML=Object.keys(W).map(s=>`<div><span><b>${t(SN[s])}</b>${Math.round(per[s]*100)}%</span><i><u style="width:${per[s]*100}%"></u></i></div>`).join("");
 const weak=Object.keys(W).filter(s=>per[s]<.75).sort((a,b)=>per[a]-per[b]);$("tips").innerHTML=(weak.length?weak.map(s=>`<li>${t("t"+s)}</li>`):[`<li>${t("tOK")}</li>`]).join("");}
$("go").onclick=()=>startExam("exam","quick");$("full").onclick=()=>startExam("exam","full");$("practice").onclick=()=>startExam("prac","quick");
$("prev").onclick=()=>{cur--;render()};$("next").onclick=()=>{cur++;render()};
$("flag").onclick=()=>{flags.has(cur)?flags.delete(cur):flags.add(cur);render()};
$("finish").onclick=()=>{const un=ans.filter(a=>a===null).length;if(un&&!confirmBox(un))return;finish()};
function confirmBox(n){$("finish").textContent=(LANG==="ar"?`${n} بدون إجابة، اضغط مرة أخرى للتسليم`:`${n} unanswered, press again to submit`);if($("finish").dataset.armed){return true}$("finish").dataset.armed=1;setTimeout(()=>{delete $("finish").dataset.armed;$("finish").textContent=t("finish")},4000);return false}
$("review").onclick=()=>{$("result").hidden=true;$("exam").hidden=false;cur=0;render()};$("again").onclick=()=>startExam(mode,SIZE);$("home").onclick=()=>{$("result").hidden=true;$("intro").hidden=false};
function onLang(){if(!$("exam").hidden)render();if(!$("result").hidden)finish()}

applyLang();
