// DOM ELEMENTS

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen')
const startButton = document.getElementById('start-button');
const screenQuestion = document.getElementById('screen-question');
const answerContainer = document.getElementById('answer-container');
const questionNumber = document.getElementById('question-number');
const totalQuestion = document.getElementById('total-question');
const score = document.getElementById('score');
const finalScore = document.getElementById('final-score');
const maxScore = document.getElementById('max-score');
const resultsMessage = document.getElementById('results-message');
const restartButton = document.getElementById('restart-button');
const progressBar = document.getElementById('progress');

// Quiz questions

const quizQuestions = [
    {
        question: 'What is the capital of France?',
        answers: [
            
                {text: 'London', correct: false },
                {text: 'Madrid', correct: false },
                {text: 'Paris', correct: true },
                {text: 'Berlin', correct: false },
            
        ],
        
    },
    {
        question: 'Which planet is known as the Red Planet',
        answers: [
            
                {text: 'Venus', correct: false },
                {text: 'Mars', correct: true },
                {text: 'Jupiter', correct: false },
                {text: 'Saturn', correct: false },
            
        ],
    },

    {
        question: 'What is the largest ocean in the Earth?',
        answers: [
            
                {text: 'Atlantic Ocean', correct: false},
                {text: 'Pacific Ocean', correct: true},
                {text: 'Indian Ocean', correct: false},
                {text: 'Arctic Ocean', correct: false},
            
        ],
    },

    {
        question: 'Which club won the premier league in 2016',
        answers: [
            
                {text: 'Chelsea', correct: false},
                {text: 'Manchester City', correct: false},
                {text: 'Leicester', correct: true},
                {text: 'Manchester United', correct: false},
            
        ],
    },

    {
        question: 'Which of these books is not written by dostoevsky',
        answers: [
            
                {text: 'The Brothers Karamazov', correct: false},
                {text: 'Demons', correct: false},
                {text: 'The Idiot', correct: false},
                {text: 'Meditations', correct: true},
            
            
        ],
    },

];

// QUIZ STATE VARIABLES

let currentQuestionIndex = 0;
let currentScore = 0;
let answerDisabled = false;

totalQuestion.textContent = quizQuestions.length;
maxScore.textContent = quizQuestions.length;

// Event Listeners

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);

function startQuiz(){
// Reset Variables

currentQuestionIndex = 0;

startScreen.classList.remove('active')
quizScreen.classList.add('active')
showQuestion()
}

function showQuestion(){
    answerDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionNumber.textContent = currentQuestionIndex + 1;
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + '%';
    screenQuestion.textContent = currentQuestion.question;

    answerContainer.innerHTML = '';
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button')
        button.textContent = answer.text
        button.classList.add('answer-btn')
        answerContainer.appendChild(button)

       button.dataset.correct = answer.correct
       button.addEventListener('click', selectAnswer)

    })
}

function selectAnswer(event){
    if(answerDisabled) return
    answerDisabled = true

    const selectedButton = event.target
    const isCorrect = selectedButton.dataset.correct === 'true'

    Array.from(answerContainer.children).forEach((button) => {
        if(button.dataset.correct === 'true'){
            button.classList.add('correct')
        }else{
            button.classList.add('incorrect')
        }
    })

    if(isCorrect){
        currentScore++
        score.textContent = currentScore
        
    }
    

    setTimeout(() => {
        currentQuestionIndex++

        

        if(currentQuestionIndex < quizQuestions.length){
        showQuestion()}else{
            showResults()
        }
    }, 1000)


}

function showResults(){
    quizScreen.classList.remove('active')
    resultsScreen.classList.add('active')
    
    finalScore.textContent = currentScore
    maxScore.textContent = quizQuestions.length

    const percentage = (currentScore / quizQuestions.length) * 100

    if(percentage === 100){
        resultsMessage.textContent = 'Perfect!'
    }else if(percentage >= 60){
        resultsMessage.textContent = 'Good Effort!'
    }else if(percentage >= 40){
        resultsMessage.textContent = 'Not bad'
    }else{
        resultsMessage.textContent = 'Keep trying'
    }
    

    
}


function restartQuiz(){
    currentQuestionIndex = 0
    currentScore = 0
    score.textContent = currentScore
    progressBar.style.width = '0%'

   resultsScreen.classList.remove('active')
   startScreen.classList.add('active')

}