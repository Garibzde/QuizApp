
const questions = [
  // 1 — Asan (Fundamentals)
  {
    question: "JavaScript-də dəyişən yaratmaq üçün ən çox istifadə olunan açar söz hansıdır?",
    answers: ["var", "tel", "let", "val"],
    correctIndex: 2
  },
  // 2 — Asan (Fundamentals)
  {
    question: "console.log() nə üçün istifadə olunur?",
    answers: [
      "Səhifədə şəkil göstərmək üçün",
      "Brauzer konsoluna məlumat yazmaq üçün",
      "CSS yazmaq üçün",
      "Funksiya yaratmaq üçün"
    ],
    correctIndex: 1
  },
  // 3 — Orta (Data types)
  {
    question: "Aşağıdakılardan hansısı JS-də primitive data type deyil?",
    answers: ["number", "string", "object", "boolean"],
    correctIndex: 2
  },
  // 4 — Asan (Fundamentals)
  {
    question: " ' === ' operatoru nəyi müqayisə edir?",
    answers: ["Yalnız dəyəri", "Dəyər və tipi", "Yalnız tipi", "Heç nəyi"],
    correctIndex: 1
  },
  // 5 — Çətin (Advanced functions – Closure)
  {
    question: "Closure nədir?",
    answers: [
      "Bir funksiya içində başqa funksiya elan etmək",
      "Funksiyanın xarici dəyişənlərə çıxışını yadda saxlaması",
      "Anonim funksiyadır",
      "Klass yaratmaq üçün istifadə olunur"
    ],
    correctIndex: 1
  },
  // 6 — Asan (Data types / Array)
  {
    question: "Array-in sonuna element əlavə edən metod hansıdır?",
    answers: ["push()", "pop()", "shift()", "slice()"],
    correctIndex: 0
  },
  // 7 — Orta (Objects: the basics)
  {
    question: "Aşağıdakılardan hansısı Object daxilində property oxumağın düzgün yoludur?",
    answers: ["obj(property)", "obj.property", "property.obj()", "obj->property"],
    correctIndex: 1
  },
  // 8 — Asan (Data types)
  {
    question: "typeof null nəticəsi nədir?",
    answers: ["'null'", "'object'", "'undefined'", "'string'"],
    correctIndex: 1
  },
  // 9 — Çətin (Advanced – Call Stack)
  {
    question: "Call Stack nə üçün istifadə olunur?",
    answers: [
      "Data saxlayan obyekt növüdür",
      "Asinxron əməliyyatları idarə edir",
      "Funksiya çağırışlarının ardıcıllığını izləyir",
      "DOM elementlərini silmək üçündür"
    ],
    correctIndex: 2
  },
  // 10 — Orta (Objects / Destructuring)
  {
    question: "Object destructuring nə edir?",
    answers: [
      "Object-i string-ə çevirir",
      "Object-in dəyərini silir",
      "Object-dən dəyişənlərə asan məlumat çıxarılmasını təmin edir",
      "Metod yaradır"
    ],
    correctIndex: 2
  },
  // 11 — Asan (Data / JSON)
  {
    question: "JSON nədir?",
    answers: [
      "CSS-in yeni versiyasıdır",
      "Məlumat mübadiləsi üçün istifadə olunan formatdır",
      "Brauzer pluginidir",
      "Şifrələmə alqoritmidir"
    ],
    correctIndex: 1
  },
  // 12 — Çətin (Classes)
  {
    question: "Class içində constructor nə üçündür?",
    answers: [
      "Yeni obyekt yarananda ilkin dəyərləri təyin etmək üçün",
      "Render üçün",
      "Event listener yaratmaq üçün",
      "Funksiya silmək üçündür"
    ],
    correctIndex: 0
  },
  // 13 — Orta (Objects / this)
  {
    question: "‘this’ açar sözü obyekt metodunda nəyi göstərir?",
    answers: ["Qlobal obyekti", "Method daxil olduğu obyektin özünü", "Array-i", "Heç nəyi"],
    correctIndex: 1
  },
  // 14 — cetin
 {
  question: "Aşağıdakılardan hansı JavaScript-də function hoisting haqqında DOĞRUDUR?",
  answers: [
    "Arrow function-lar tam şəkildə hoist olunur",
    "Bütün funksiyalar eyni şəkildə hoist olunur",
    "Function expression-lar hoist olunur",
    "Function declaration-lar hoist olunur"
  ],
  correctIndex: 3
},
  // 15 — Çətin (Advanced / Promise)
  {
    question: "Promise nəyi həll etmək üçün yaradılıb?",
    answers: [
      "DOM manipulyasiyasını",
      "Sinxron əməliyyatları",
      "Asinxron əməliyyatları idarə etmək üçün",
      "CSS animasiyalarını"
    ],
    correctIndex: 2
  }
];


let currentQuestion = 0; 
let score = 0;          
let answered = false;   


let timerId = null;
let timeLeft = 20;


const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const btnEl = document.getElementById("btn");
const resultEl = document.getElementById("result");
const timerEl = document.getElementById("timer");


showQuestion();


function showQuestion() {
  answered = false;


  resultEl.innerHTML = "";
  answersEl.innerHTML = "";

  const current = questions[currentQuestion];

 
  questionEl.textContent = `${currentQuestion + 1}. ${current.question}`;

  
  current.answers.forEach((text, index) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.classList.add("answer-btn");

    
    btn.dataset.correct = index === current.correctIndex ? "true" : "false";

    btn.addEventListener("click", selectAnswer);
    answersEl.appendChild(btn);
  });

 
  btnEl.textContent = currentQuestion === questions.length - 1 ? "Finish" : "Next";

  
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  
  timeLeft = 20;
  timerEl.textContent = `Vaxt: ${timeLeft} saniyə`;
  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Vaxt: ${timeLeft} saniyə`;
    if (timeLeft<=0) {
      clearInterval(timerId)
      handleTimeUp()

    }
  },1000)
}

function handleTimeUp() {
  if(answered) return

  answered=true
  Array.from(answersEl.children).forEach((btn)=>{
    btn.disabled=true
    if (btn.dataset.correct==='true') {
      btn.classList.add('correct')      
    }
  })
    goToNextQuestion();
}

function selectAnswer(params) {
  if(answered) return

  answered=true
  clearInterval(timerId)

  const selectedButton=params.target
  const isCorect=selectedButton.dataset.correct==='true'

  if (isCorect) {
    selectedButton.classList.add('correct')
    score++
  }else{
    selectedButton.classList.add('wrong')
  }
}

function goToNextQuestion() {
  if(currentQuestion<questions.length-1){
    currentQuestion++
    showQuestion();
  }else{
    showResult()
  }
}

btnEl.addEventListener("click",()=>{
  if(btnEl.dataset.action==="restart"){
    restartQuiz()
    return
  }

  if(!answered) return
  clearInterval(timerId)
  goToNextQuestion()
})  

function showResult(){
  clearInterval(timerId)
  timerEl.textContent=''

  questionEl.textContent = "Quiz bitdi!";
  answersEl.innerHTML = "";

  const total = questions.length;
  const s = score;
  let message = ""

  if (s <= 5) {
    message = `Get özünə başqa sənət tap Nəticən: ${s}/${total}`;
  } else if (s <= 9) {
    message = `Belə də... hələ də hazır deyilsən Nəticən: ${s}/${total}`;
  } else if (s <= 13) {
    message = `Pis deyilsən, deliska  Nəticən: ${s}/${total}`;
  } else if (s === 14) {
    message = `Heyf səndən... Bəxdinizi yeniden sınayın Nəticən: ${s}/${total}`;
  } else if (s === 15) {
    message = `QAZANDIN! Ninja JS oldun! Nəticən: ${s}/${total}`;
  }
   resultEl.textContent = message;

  btnEl.textContent = "Yenidən başlat";
  btnEl.dataset.action = "restart";
}

function restartQuiz() {
  currentQuestion=0
  score=0
  answered=false

  btnEl.textContent='Next'
  btnEl.dataset.action=''

  resultEl.textContent=''
  showQuestion()
}