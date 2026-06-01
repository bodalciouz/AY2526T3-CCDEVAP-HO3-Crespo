/*
 Crespo, Carl
 CCDEVAP HO3 - S16
*/

let num1, num2, operator, correctAnswer;
let score = 0;

const operators = ["+", "-", "*"];

function generateQuestion(){
    
    num1 = Math.floor(Math.random() * 11);
    num2 = Math.floor(Math.random() * 11);

    operator = operators[Math.floor(Math.random() * operators.length)];
    
    if(operator === "+"){
        correctAnswer = num1 + num2;
    }else if(operator === "-"){
        correctAnswer = num1 - num2;
    }else if(operator === "*"){
        correctAnswer = num1 * num2;
    }

    document.getElementById("question").innerHTML = num1 + " " + operator + " " + num2;

    document.getElementById("answer").value = "";
}

function checkAnswer(){

    let userAnswer = Number(document.getElementById("answer").value);
    let isCorrect = (userAnswer === correctAnswer);
    let answerBeforeChange = correctAnswer;

    generateQuestion();

    let message = document.getElementById("message");

    if(isCorrect){
        score++;

        message.innerHTML = "Correct!";
        message.style.color = "green";
    }else{
        message.innerHTML = "Wrong! Correct answer is " + answerBeforeChange + ".";
        message.style.color = "red";
    }

    document.getElementById("score").innerHTML = score;

    if(score >= 5){
        document.getElementById("div-questions").style.display = "none";
        document.getElementById("div-success").style.display = "block";
    }
}

function playAgain(){
    
    score = 0;

    document.getElementById("score").innerHTML = score;
    document.getElementById("message").innerHTML = "";
       
    document.getElementById("div-success").style.display = "none";
    document.getElementById("div-questions").style.display = "block";

    generateQuestion();
}

generateQuestion();