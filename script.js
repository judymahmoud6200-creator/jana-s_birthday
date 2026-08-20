const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const messages = {
  happy: {
    title:"when you're happy",
    body:`Being happy at this moment is the least you deserve, really. You deserve to have a lot of joy and happiness every second!<br><br>
If you haven't noticed this, your smile is so adorable. I love it so much. I feel like my soul has returned to my body again!<br><br>
Every time you're happy, remember to be more and more happy, and show everyone that beautiful smile of yours. <em>(Don't do this, I'm so jealous of other people getting to see your smile.)</em><br><br>
And please tell me that you're happy, and just start talking for hours about your happiness. That will make my day.`
  },
  bored: {
    title:"when you're bored",
    body:`There are really good things you can do!!<br><br>
Hmmmmmm... you can play chess, Sudoku, or Genshin! You can also watch a peak movie and tell me the name of it, read a new book, or just challenge yourself with a to-do list of achievements.<br><br>
You can go for coffee with Marwa and try a new drink.<br><br>
And the best thing you can do when you feel bored? <strong>Just text me!!</strong><br><br>
I'm always here for you, whether you want to text or call. Just tell me whatever you want.`
  },
  laugh: {
    title:"when you need a laugh",
    body:`مرة واحد صعيدي وقع من الدور التاسع، الناس اتلمت عليه وقالتله:<br>
"إيه اللي حصل؟"<br><br>
قالهم:<br>
"معرفش والله، لسه نازل."<br><br>
ــــــــــــــــــــــــــــــــ<br><br>
مرة واحد صعيدي كلم واحد سوهاجي في حرب ضد أمريكا، قاله:<br>
"إنت من ديشنا؟"<br><br>
قاله السوهاجي:<br>
"لا."<br><br>
قاله:<br>
"يبقى إنت من جيش العدو."<br><br>
وراح مديله طلقتين 😭`
  },
  reminder: {
    title:"when you need a reminder",
    body:`You are allowed to have bad days. You are allowed to be tired, confused, quiet, loud, excited, or completely random.<br><br>
You don't have to be perfect to be loved, and you never have to earn your place in someone's life by being anything other than yourself.<br><br>
So, in case you forgot: you are very, very loved. ♡`
  },
  miss: {
    title:"when you miss me",
    body:`<strong>FUCK, JUST TELLING ME THAT YOU'RE MISSING ME AND I'LL KISS SO UNGENTLEMANLY.</strong><br><br>
I'm kidding, but really, just tell me. I'm all ears for you. It's not embarrassing, so don't be shy about your feelings, whatever they are.<br><br>
Just tell me, and I promise I'll do my best to handle your sweet feelings.<br><br>
Or you can just go to the media section in our chat and look at our old pictures and remember our memories. <em>(I do it too, and trust me, the missing is getting worse every time.)</em>`
  }
};

const quiz = [
  ["What do I call you when I'm being extra affectionate?",["My little moon","janjontii","A7A","Gray cat"],1],
  ["If we were two cats, what would we be?",["Two orange cats","Orange cat & gray cat","Orange cat & white cat","Two gray cats"],1],
  ["What is the extremely official name of our duo?",["GeminiForth","Teeteepor","PerthSanta","WiliamEst"],1],
  ["Which sentence somehow became part of our conversations?",["Mohamed Ramadan","Mayan El said","Mahmoud Sameh","Ali Rabi3"],2],
  ["Which of these could you probably spend hours doing?",["Cooking","Reading","Playing Genshin","Watching a really good movie/series","All of the above"],4],
  ["Which combination sounds the most like you?",["Books, cats & music","Pink lilies, drawing & animals","Genshin, violin & cooking","Owls, swans & horses","All of the above"],4],
  ["What are we keeping alive against all odds?",["A Snapchat streak","A TikTok streak called Tartora","A Duolingo streak","Our sleep schedule"],1],
  ["If Jana disappears for 6 hours, what will be my first guess for where you are?",["Cooking yogurt","Playing Genshin","Sleeping","Her internet IS BAD","All of the above"],4],
  ["What did I save you in my phone as?",["janjontii","My gray cat","I told the moon about you","JanaA7A"],2],
  ["What could I never get tired of?",["Your eyes","Your laugh","Your voice","Hearing you say “ya Judy”","All of the above"],4]
];

const secrets = {
  eyes:["Your eyes","I love your eyes."],
  laugh:["Your laugh","I love your laugh."],
  voice:["Your voice","I love your voice."],
  judy:["The way you say “ya Judy”","I love the way you say “ya Judy.”"],
  yell:["The way you yell at me","I love the way you yell at me."],
  nature:["Your love for animals & nature","I love how much you love animals and nature."]
};

const found = new Set(JSON.parse(localStorage.getItem("janaSecrets") || "[]"));
let quizIndex=0, score=0;

function updateProgress(){
  const n = Math.min(6, found.size);
  $("#secretCount").textContent = `${n} / 6`;
  const pct = Math.round(n/6*100);
  $("#progressBar").style.width = `${pct}%`;
  $("#progressText").textContent = `${n} / 6 unlocked`;
  if(n===6) $("#finalGateTitle").textContent = "you found everything.";
}
function showToast(t){
  const el=$("#toast"); el.textContent=t; el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),1800);
}
function scrollToEl(selector){ const el=$(selector); if(el) el.scrollIntoView({behavior:"smooth",block:"start"}); }

$$("[data-scroll]").forEach(btn=>btn.addEventListener("click",()=>scrollToEl(btn.dataset.scroll)));

$$(".mood-card").forEach(card=>{
  card.addEventListener("click",()=>{
    $$(".mood-card").forEach(c=>c.classList.remove("selected"));
    card.classList.add("selected");
    document.body.classList.remove("pink-mode","blue-mode","main-mode");
    if(card.dataset.mood==="pink") document.body.classList.add("pink-mode");
    if(card.dataset.mood==="blue") document.body.classList.add("blue-mode");
    if(card.dataset.mood==="main") document.body.classList.add("main-mode");
    $("#moodNote").textContent = `good choice, janjontii. ♡`;
    showToast("mission unlocked ♡");
    setTimeout(()=>scrollToEl("#archives"),700);
  });
});

function openMessage(key){
  const m=messages[key];
  $("#messageTitle").textContent=m.title;
  $("#messageBody").innerHTML=m.body;
  $("#messagePanel").classList.add("open");
  $("#messagePanel").setAttribute("aria-hidden","false");
}
function closeMessage(){
  $("#messagePanel").classList.remove("open");
  $("#messagePanel").setAttribute("aria-hidden","true");
}
$$(".envelope").forEach(e=>e.addEventListener("click",()=>openMessage(e.dataset.message)));
$(".close-message").addEventListener("click",closeMessage);
$("#messagePanel").addEventListener("click",e=>{if(e.target.id==="messagePanel")closeMessage()});

function renderQuiz(){
  const [q,answers] = quiz[quizIndex];
  $("#qCounter").textContent=`Question ${String(quizIndex+1).padStart(2,"0")} / 10`;
  $("#scoreText").textContent=`score: ${score}`;
  $("#questionText").textContent=q;
  const wrap=$("#answers"); wrap.innerHTML="";
  $("#quizFeedback").textContent="";
  $("#nextQuestion").classList.add("hidden");
  answers.forEach((a,i)=>{
    const b=document.createElement("button");
    b.className="answer"; b.textContent=`${String.fromCharCode(65+i)}. ${a}`;
    b.addEventListener("click",()=>answerQuiz(i));
    wrap.appendChild(b);
  });
}
function answerQuiz(i){
  const correct=quiz[quizIndex][2];
  const buttons=$$(".answer");
  buttons.forEach((b,idx)=>{
    b.classList.add("disabled");
    if(idx===correct) b.classList.add("correct");
    if(idx===i && i!==correct) b.classList.add("wrong");
  });
  if(i===correct){score++; $("#quizFeedback").textContent="correct ♡";}
  else $("#quizFeedback").textContent="hmmmm... interesting choice 😭";
  $("#scoreText").textContent=`score: ${score}`;
  $("#nextQuestion").classList.remove("hidden");
}
$("#nextQuestion").addEventListener("click",()=>{
  quizIndex++;
  if(quizIndex<quiz.length) renderQuiz();
  else{
    $("#questionText").innerHTML=`${score} / 10`;
    $("#answers").innerHTML="";
    $("#quizFeedback").textContent=score===10?"okay, you know your own lore. ♡":"okay... we need to talk. 😭";
    $("#nextQuestion").classList.add("hidden");
    setTimeout(()=>scrollToEl("#songs"),1000);
  }
});
renderQuiz();

$$(".song-toggle").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const note=$("#note-"+btn.dataset.audio);
    note.classList.toggle("open");
    btn.textContent=note.classList.contains("open")?"hide note":"read note";
  });
});

function openSecret(key){
  if(!secrets[key]) return;
  const firstTime=!found.has(key);
  found.add(key);
  localStorage.setItem("janaSecrets",JSON.stringify([...found]));
  $("#secretTitle").textContent=secrets[key][0];
  $("#secretText").textContent=secrets[key][1];
  $("#secretModal").classList.add("open");
  $("#secretModal").setAttribute("aria-hidden","false");
  updateProgress();
  if(firstTime) showToast("you found one ♡");
}
$$(".secret").forEach(s=>s.addEventListener("click",()=>openSecret(s.dataset.secret)));
$(".close-secret").addEventListener("click",()=>$("#secretModal").classList.remove("open"));
$(".modal-backdrop").addEventListener("click",()=>$("#secretModal").classList.remove("open"));

$("#openLetter").addEventListener("click",()=>{
  if(found.size<6){
    showToast(`find the little things first — ${found.size}/6`);
    scrollToEl("#secrets");
    return;
  }
  scrollToEl("#letter");
  setTimeout(()=>scrollToEl("#final"),1400);
});
$("#replay").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

updateProgress();

window.addEventListener("load",()=>{
  setTimeout(()=>{
    $("#loader").style.opacity="0";
    setTimeout(()=>$("#loader").remove(),500);
    $("#site").classList.remove("hidden");
  },2200);
});
