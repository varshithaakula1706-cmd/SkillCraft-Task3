const questions = [

{
question:"Which language is used for styling web pages?",
answers:[
{text:"HTML", correct:false},
{text:"CSS", correct:true},
{text:"Java", correct:false},
{text:"Python", correct:false}
]
},

{
question:"Which language makes websites interactive?",
answers:[
{text:"CSS", correct:false},
{text:"JavaScript", correct:true},
{text:"C", correct:false},
{text:"SQL", correct:false}
]
},

{
question:"What does HTML stand for?",
answers:[
{text:"Hyper Text Markup Language", correct:true},
{text:"Home Tool Markup Language", correct:false},
{text:"Hyperlinks Text Management Language", correct:false},
{text:"HighText Machine Language", correct:false}
]
},

{
question:"Which company developed Java?",
answers:[
{text:"Google", correct:false},
{text:"Sun Microsystems", correct:true},
{text:"Microsoft", correct:false},
{text:"Apple", correct:false}
]
},

{
question:"Which symbol is used for comments in JavaScript?",
answers:[
{text:"//", correct:true},
{text:"<!-- -->", correct:false},
{text:"#", correct:false},
{text:"**", correct:false}
]
}

];

const questionElement=document.getElementById("question");
const answersElement=document.getElementById("answers");
const nextBtn=document.getElementById("nextBtn");

let currentQuestion=0;
let score=0;

function startQuiz(){
currentQuestion=0;
score=0;
showQuestion();
}

function showQuestion(){

nextBtn.style.display="none";

answersElement.innerHTML="";

let current=questions[currentQuestion];

questionElement.innerHTML=current.question;

current.answers.forEach(answer=>{

const button=document.createElement("button");

button.innerHTML=answer.text;

button.classList.add("btn");

button.dataset.correct=answer.correct;

button.addEventListener("click",selectAnswer);

answersElement.appendChild(button);

});

}

function selectAnswer(e){

const selected=e.target;

if(selected.dataset.correct==="true"){
score++;
}

Array.from(answersElement.children).forEach(button=>{

button.disabled=true;

if(button.dataset.correct==="true"){
button.style.background="green";
button.style.color="white";
}
else{
button.style.background="red";
button.style.color="white";
}

});

nextBtn.style.display="inline-block";

}

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion<questions.length){
showQuestion();
}
else{
showScore();
}

});

function showScore(){

document.getElementById("quiz-box").classList.add("hide");

document.getElementById("result").classList.remove("hide");

document.getElementById("score").innerHTML=
score+" / "+questions.length;

}

startQuiz();