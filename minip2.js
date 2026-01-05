const questions=[
    {
        question:"What does HTML stand for?",
        answers:[
            {
                text:"Hyper Text Markup Language",
                correct:true},
            {
                text:"Home Tool Markup Language",
                correct:false},
            {
                text:"Hyperlinks and Text Markup Language",
                correct:false},
            {
                text:"Hyperlinking Text Marking Language",
                correct:false
            },
                
                
            
        ]
    },
    {
        question:"What does CSS stand for?",
        answers:[
            {
                text:"Cascading Style Sheets",
                correct:true},
            {
                text:"Computer Style Sheets",
                correct:false},
            {
                text:"Creative Style Sheets",
                correct:false},
            {
                text:"Colorful Style Sheets",
                correct:false
            },
        ]
    },
    {
        question:"What does JS stand for?",
        answers:[
            {
                text:"JavaScript",
                correct:true},

            {
                text:"JavaSource",
                correct:false},
            {
                text:"JustScript",
                correct:false},
            {
                text:"JavaStyle",
                correct:false
            },

        ]
    },
    {
        question:"Which HTML element is used to define important text?",
        answers:[
            {
                text:"strong",
                correct:true},
            {
                text:"important",
                correct:false},
            {
                text:"b",
                correct:false},
            {
                text:"i",
                correct:false
            },
        ]
    },
    {
        question:"Which CSS property is used to change the text color of an element?",
        answers:[
            {
                text:"color",
                correct:true},
            {
                text:"text-color",
                correct:false},
            {
                text:"font-color",
                correct:false},
            {
                text:"background-color",
                correct:false
            },
        ]
    },
    {
        question:"Which symbol is used for comments in JavaScript?",
        answers:[
            {
                text:"//",
                correct:true},
            {
                text:"/* */",
                correct:false},
            {
                text:"?",
                correct:false},
            {
                text:"****",
                correct:false
            },
        ]
    },

];
const questionElement=document.getElementById("question");
const answerButton=document.getElementById("answer-button");
const nextButton=document.getElementById("next-button");
let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}   
function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo+". "+currentQuestion.question;

    currentQuestion.answers.forEach(answer=>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        button.addEventListener("click",selectAnswer);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
        
    });
}


function resetState(){
    nextButton.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}


function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
}else{
        selectedBtn.classList.add("incorrect");
}
Array.from(answerButton.children).forEach(button=>{
    if(button.dataset.correct==="true"){
        button.classList.add("correct");
    }
    button.disabled=true;
});
nextButton.style.display="block";
}


function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="Play Again";
    nextButton.style.display="block";
}


function hanndleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex<questions.length){
        hanndleNextButton();
    }else{
        startQuiz();
    }
});



startQuiz();


