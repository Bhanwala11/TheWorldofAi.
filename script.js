const $=s=>document.querySelector(s);
// background network
(function(){const c=$('#bg'),x=c.getContext('2d');let w,h,p=[];
function r(){w=c.width=innerWidth;h=c.height=innerHeight;p=Array.from({length:Math.min(70,w/14|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:Math.random()-.5,vy:Math.random()-.5}))}
addEventListener('resize',r);r();
(function t(){x.clearRect(0,0,w,h);for(const a of p){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;x.fillStyle='#6cf8';x.beginPath();x.arc(a.x,a.y,2,0,7);x.fill();
for(const b of p){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110){x.strokeStyle='rgba(120,160,255,'+(.25-d/440)+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
requestAnimationFrame(t)})()})();
// typing
(function(){const L=['Discover how machines learn.','Play games. Take quizzes.','Ask our AI anything.','Created by Sabhya Bhanwala.'];let i=0,j=0,d=0;const e=$('#type');
(function t(){const s=L[i];e.textContent=s.slice(0,j);if(!d&&j++==s.length){d=1;return setTimeout(t,1400)}if(d&&j--==0){d=0;i=(i+1)%L.length}setTimeout(t,d?30:65)})()})();
// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on')}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
document.querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n;let v=0;const t=setInterval(()=>{v+=Math.ceil(n/50);if(v>=n){v=n;clearInterval(t)}e.textContent=v},35)});
function confetti(){for(let i=0;i<60;i++){const c=document.createElement('i');c.className='cf';c.style.left=Math.random()*100+'vw';c.style.background=['#6cf','#b46cff','#ff6ca8','#4be39a','#ffd36c'][i%5];c.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),3000)}}
// quiz
const Q=[
["Who proposed the famous Turing Test?",["Alan Turing","Bill Gates","Elon Musk","Isaac Newton"],0],
["What does AI stand for?",["Automatic Internet","Artificial Intelligence","Advanced Input","Applied Instruments"],1],
["Which computer beat chess champion Garry Kasparov in 1997?",["Watson","AlphaGo","Deep Blue","Siri"],2],
["Machine Learning means computers…",["never learn","learn from data","only follow fixed rules","need no electricity"],1],
["Which is an example of Generative AI?",["A calculator","Creating a new image from a text prompt","A light switch","A ruler"],1],
["Neural networks are inspired by…",["the human brain","the ocean","car engines","clouds"],0],
["What should you do with important facts from an AI?",["Trust blindly","Double-check them","Ignore them","Delete them"],1]];
let qi=0,qs=0,lock=0;
function showQ(){const b=$('#qbox');if(qi>=Q.length){const g=qs>=6?'🏆 Genius!':qs>=4?'🌟 Great job!':'📚 Keep learning!';b.innerHTML='<div style="text-align:center"><div style="font-size:60px">'+g.split(' ')[0]+'</div><h3>'+g+'</h3><p>You scored <b>'+qs+' / '+Q.length+'</b></p><button class="btn" id="qr">Play again</button></div>';if(qs>=4)confetti();$('#qr').onclick=()=>{qi=qs=0;showQ()};return}
const q=Q[qi];b.innerHTML='<div class="row"><span>Question '+(qi+1)+'/'+Q.length+'</span><span>Score: '+qs+'</span></div><div class="bar"><i style="width:'+qi/Q.length*100+'%"></i></div><div class="q"></div><div id="os"></div>';
b.querySelector('.q').textContent=q[0];lock=0;
q[1].forEach((o,i)=>{const B=document.createElement('button');B.className='opt';B.textContent=o;B.onclick=()=>{if(lock)return;lock=1;if(i==q[2]){B.classList.add('ok');qs++}else{B.classList.add('no');$('#os').children[q[2]].classList.add('ok')}setTimeout(()=>{qi++;showQ()},1100)};$('#os').appendChild(B)})}
showQ();
// memory
const E=['🤖','🧠','💡','🚀','🎮','🔮','⚡','🌐'];let first=null,busy=0,mv=0,mt=0;
function mem(){const m=$('#mm');m.innerHTML='';mv=mt=0;$('#mv').textContent=0;first=null;busy=0;
[...E,...E].sort(()=>Math.random()-.5).forEach(e=>{const t=document.createElement('div');t.className='tile';t.innerHTML='<div><span class="fr">❓</span><span class="bk">'+e+'</span></div>';t.dataset.e=e;
t.onclick=()=>{if(busy||t.classList.contains('f'))return;t.classList.add('f');if(!first){first=t;return}
mv++;$('#mv').textContent=mv;if(first.dataset.e==t.dataset.e){first.classList.add('m');t.classList.add('m');first=null;if(++mt==8)confetti()}else{busy=1;const a=first;first=null;setTimeout(()=>{a.classList.remove('f');t.classList.remove('f');busy=0},800)}};m.appendChild(t)})}
$('#mmr').onclick=mem;mem();
// catch the bot
const H=$('#holes');for(let i=0;i<9;i++){const h=document.createElement('div');h.className='hole';h.innerHTML='<span>🤖</span>';H.appendChild(h)}
let sc=0,tl=20,run=0,best=0,iv,tv;
const holes=[...H.children];
holes.forEach(h=>h.onclick=()=>{if(run&&h.classList.contains('up')){h.classList.remove('up');sc++;$('#sc').textContent=sc}});
$('#cbs').onclick=()=>{if(run)return;run=1;sc=0;tl=20;$('#sc').textContent=0;$('#tm').textContent=20;
iv=setInterval(()=>{holes.forEach(h=>h.classList.remove('up'));holes[Math.random()*9|0].classList.add('up')},650);
tv=setInterval(()=>{$('#tm').textContent=--tl;if(tl<=0){clearInterval(iv);clearInterval(tv);run=0;holes.forEach(h=>h.classList.remove('up'));if(sc>best)best=sc;$('#best').textContent='Best: '+best;if(sc>=12)confetti()}},1000)};
// chat
const log=$('#log'),inp=$('#inp');let hist=[],samp,busyC=0;
const FB={ai:'Artificial Intelligence is the ability of machines to do tasks that normally need human intelligence, like learning, understanding language and solving problems.',ml:'Machine Learning lets computers learn patterns from data instead of being given every rule.',hello:'Hello! 👋 I’m the AI of this website. Ask me anything!',who:'This website was created by Sabhya Bhanwala, who did the most work on the project. The team: Sabhya Bhanwala, Vihaan Dagar, Rihaan Dagar and Naksh Singhal.'};
function fb(t){t=t.toLowerCase();if(/sabhya|team|who (made|created|built)|creator/.test(t))return FB.who;if(/machine learning|\bml\b/.test(t))return FB.ml;if(/\bai\b|artificial/.test(t))return FB.ai;if(/hi|hello|hey/.test(t))return FB.hello;return 'My live brain is not connected right now, but I can still tell you about AI, machine learning and this website’s team. Try asking “What is AI?” (On the downloaded copy, use the 🔑 button to connect the full AI.)'}
function add(c,t){const m=document.createElement('div');m.className='msg '+c;m.textContent=t;log.appendChild(m);log.scrollTop=log.scrollHeight;return m}
add('a','Hi! 👋 I’m the AI assistant of The World of AI. Ask me anything, about AI or any other topic!');
['What is AI?','Explain neural networks simply','Tell me a joke','Who created this website?','Help me with my homework'].forEach(s=>{const c=document.createElement('button');c.className='chip';c.textContent=s;c.onclick=()=>{inp.value=s;send()};$('#chips').appendChild(c)});
const SYS='You are the friendly AI assistant on a website called "The World of AI". Answer every question helpfully, clearly and honestly, like a smart, kind assistant. Keep answers short and easy to read unless asked for more. Facts about the site: it was created by Sabhya Bhanwala, who did the most work on the project; team members are Sabhya Bhanwala, Vihaan Dagar, Rihaan Dagar and Naksh Singhal. Refuse anything harmful politely. Reply in the language the user writes in.';
let KEY='';
async function viaKey(){const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':KEY,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-5-5',max_tokens:1000,system:SYS,messages:hist.slice(-11)})});const d=await r.json();if(!r.ok)throw new Error((d.error&&d.error.message)||'API error');return d.content.map(x=>x.text||'').join('')}
async function send(){const t=inp.value.trim();if(!t||busyC)return;inp.value='';busyC=1;add('u',t);hist.push({role:'user',content:t});
const m=add('a','');m.innerHTML='<span class="dots"><span></span><span></span><span></span></span>';
try{if(samp===undefined){try{samp=await claude.use('sample')}catch(e){samp=null}}
if(!samp){if(!KEY)throw 0;const t2=await viaKey();m.textContent=t2;hist.push({role:'assistant',content:t2});busyC=0;log.scrollTop=log.scrollHeight;return}
const msgs=[{role:'user',content:SYS+'\n\nConversation so far follows. Reply only to the last user message.'},{role:'assistant',content:'Understood.'}].concat(hist.slice(-11));
const r=await samp(msgs,{cache:false,onText:({text})=>{m.textContent=text;log.scrollTop=log.scrollHeight}});
m.textContent=r.text;hist.push({role:'assistant',content:r.text})}
catch(e){if(!samp)$('#kb').style.display='inline-block';const why=e&&e.message?e.message:'';const a=(why?'⚠️ AI error: '+why+'\n\n':'')+fb(t);m.textContent=a;hist.push({role:'assistant',content:a})}
busyC=0;log.scrollTop=log.scrollHeight}
$('#kb').onclick=()=>{const k=prompt('Paste your Anthropic API key. It stays only in this browser tab:');if(k){KEY=k.trim();add('a','🔑 Key saved for this session. Ask me anything!');$('#kb').style.display='none'}};
$('#go').onclick=send;inp.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
