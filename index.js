const quizData = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: 3,
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs S"],
        correct: 1,
    },
    {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Hypertext Markdown Language", "Hyperloop Machine Language", "Helicopters"],
        correct: 0,
    },
    {
        question: "In which year was JavaScript launched?",
        options: ["1996", "1995", "1994", "none of the"],
        correct: 1,
    }
];

// Select elements

const quiz = document.querySelector('#quiz');
const answerElm = document.querySelectorAll(".answer");
const questionElm = document.getElementById("question");
const option_1 = document.getElementById("option_1");
const option_2 = document.getElementById("option_2");
const option_3 = document.getElementById("option_3");
const option_4 = document.getElementById("option_4");
const submitBtn = document.querySelector("#submit");

let currentQuiz = 0;
let score = 0;

// Load first question
const loadQuiz = () => {
    const { question, options } = quizData[currentQuiz];
    console.log( question); // ✅ will show in console
    questionElm.innerText = `${currentQuiz+1}:  ${question}`;
    option_1.innerText = options[0];
    option_2.innerText = options[1];
    option_3.innerText = options[2];
    option_4.innerText = options[3];
};

loadQuiz();

const getSelectedOption = ()=>{
    let ans_index;
    answerElm.forEach((currOption , index) =>{
        if(currOption.checked){
            ans_index = index;
        }
    });
    return ans_index;
}

const deselectedAnswers =()=>{
    answerElm.forEach((currElm) => currElm.checked = false);
}

submitBtn.addEventListener("click" , ()=>{
    const selectedOptionIndex = getSelectedOption();
    console.log(selectedOptionIndex);

    if(selectedOptionIndex === quizData[currentQuiz].correct){
        score++;
    }
    currentQuiz++;
if(currentQuiz < quizData.length){
    deselectedAnswers();
    loadQuiz();
}else{
    quiz.innerHTML = `
  <div class="result">
    <h2 class="score-title">🎉 Quiz Completed!</h2>
    <p class="score-text">You scored <strong>${score}</strong> out of <strong>${quizData.length}</strong></p>
    <button class="reload-button" onclick="location.reload()">Play Again</button>
  </div>
`;
}

});

