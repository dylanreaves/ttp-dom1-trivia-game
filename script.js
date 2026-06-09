// These won't work without running them inside the browser
const gameTitle = document.getElementById("game-title")
const scoreDisplay = document.getElementById("score")
const questionNumber = document.getElementById("question-number") // select #question-number  → store in questionNumber
const questionText = document.getElementById("question-text") // select #question-text    → store in questionText
const questionCard = document.getElementById("question-card") // select #question-card    → store in questionCard
const answerList = document.getElementById("answer-list") // select #answer-list      → store in answerList
const nextButton = document.getElementById("next-btn") // select #next-btn         → store in nextBtn
const endScreen = document.getElementById("end-screen") // select #end-screen       → store in endScreen

const answerBtnsCollection = document.getElementsByClassName("answer-btn")
const answerBtnsNodeList = document.querySelectorAll(".answer-btn") // select ".answer-btn" using querySelectorAll → store in answerBtnsNodeList

// getElementsByClassName returns an HTMLCollection.
// querySelectorAll returns a NodeList.
// To use .map() on either, convert with Array.from() or [...collection] to turn it into an array.
const btnArray = Array.from(answerBtnsNodeList)

console.log(answerBtnsCollection)
console.log(answerBtnsNodeList)

console.log(answerBtnsCollection.map)
console.log(answerBtnsNodeList.forEach)

console.log(btnArray)

gameTitle.textContent = "⚡ Quick Fire Trivia"
console.log("First question:", questionText.textContent)
questionNumber.textContent = questionNumber.textContent.toUpperCase()

const firstBtn = answerBtnsNodeList[0]
const firstLi = firstBtn.parentElement

console.log("The first button:", firstBtn)
console.log("Its parent <li>:", firstLi)
console.log("The <ul> that holds all buttons:", firstLi.parentElement)

questionCard.classList.add("answered")
// Look at the browser — does the card look different?

questionCard.classList.remove("answered")
// Back to normal