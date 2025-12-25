/* Sorular - resim tabanlı */
const questions = [
  { image: "images/soru1.png", options:["A) Fırsat ve imkân eşitliği","B) Genellik ve eşitlik","C) Bilimsellik","D) Planlılık","E) Süreklilik"], correct:"A" },
  { image: "images/soru2.png", options:["A) Yöneltme","B) Ferdin ve toplumun ihtiyaçları","C) Planlılık","D) Bilimsellik","E) Eğitim hakkı"], correct:"A" },
  { image: "images/soru3.png", options:["A) Bilimsellik","B) Planlılık","C) Süreklilik","D) Demokrasi eğitimi","E) Her yerde eğitim"], correct:"B" },
  { image: "images/soru4.png", options:["A) Planlılık","B) Bilimsellik","C) Süreklilik","D) Ferdin ve toplumun ihtiyaçları","E) Karma eğitim"], correct:"D" }
];

let currentQ = 0;
let group = "";
let answers = [];
let score = 0;

function startGame(){
  group = document.getElementById("groupName").value.trim();
  if(!group){alert("Grup adı yazın"); return;}
  document.getElementById("intro").style.display="none";
  showQuestion();
}

function showQuestion(){
  if(currentQ >= questions.length){ endGame(); return; }
  const q = questions[currentQ];
  document.getElementById("quiz").style.display="block";
  document.getElementById("qTitle").textContent = "Soru "+(currentQ+1);
  const img = document.getElementById("qImage");
  if(q.image){
    img.src = q.image;
    img.style.display = "block";
    document.getElementById("qText").textContent = "";
  } else {
    img.style.display = "none";
    document.getElementById("qText").textContent = q.text || "";
  }
  const form = document.getElementById("quizForm");
  form.innerHTML="";
  q.options.forEach(opt=>{
    form.innerHTML += `<label><input type="radio" name="opt" value="${opt[0]}"> ${opt}</label>`;
  });
}

function submitAnswer(){
  const choice = document.querySelector('input[name="opt"]:checked');
  if(!choice){alert("Seçenek işaretleyin"); return;}
  const q = questions[currentQ];
  let result = "Yanlış";
  let pts = 0;
  if(choice.value === q.correct){ result="Doğru"; pts=50; score+=50; }
  answers.push({q:currentQ+1, result, pts});
  currentQ++;
  showQuestion();
}

function endGame(){
  document.getElementById("quiz").style.display="none";
  document.getElementById("scoreboard").style.display="block";
  const tbody = document.querySelector("#resultsTable tbody");
  tbody.innerHTML="";
  answers.forEach(a=>{
    tbody.innerHTML += `<tr><td>${group}</td><td>${a.q}</td><td>${a.result}</td><td>${a.pts}</td></tr>`;
  });
  tbody.innerHTML += `<tr><td colspan="3"><strong>Toplam</strong></td><td><strong>${score}</strong></td></tr>`;
}