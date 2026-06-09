const questions = [
  {
    text: "Who invented the World Wide Web?",
    answers: [
      "Tim Berners-Lee",
      "Bill Gates",
      "Linus Torvalds",
      "Ada Lovelace"
    ],
    correct: 0,  // index of the correct answer in the answers array
    correctValue: "",
    explanation: "",
  },
  {
    text: "How many continents are there on Earth?",
    answers: [
      "7",
      "6",
      "9",
      "8"
    ],
    correct: 0,  // index of the correct answer in the answers array
    correctValue: "",
    explanation: "There are only 7 continents: Australia, Asia, Europe, Africa, North America, South America, Antartica"
  },
  {
    text: "What does CPU stand for?",
    answers: [
      "Core Power Unit",
      "Computer Preprocessor Unit",
      "Central Processing Unit",
      "Control Protocol Unit"
    ],
    correct: 2,  // index of the correct answer in the answers array
    correctValue: "",
    explanation: "CPU stands for Center Processing Unit.",
  },
  {
    text: "What country invented French Fries?",
    answers: [
      "Ireland",
      "United States",
      "France",
      "Belgium"
    ],
    correct: 3,  // index of the correct answer in the answers array
    correctValue: "",
    explanation: "Despite the name, French Fries were actually invented in Belgium. ",
  },
  {
    text: "Solve for x: 5x - 10 = 20",
    answers: [
      "5",
      "2",
      "6",
      "4"
    ],
    correct: 2,  // index of the correct answer in the answers array
    correctValue: "",
    explanation: "Step 1: Start by adding 10 on both sides (5x = 30). Step 2: Isolate x by diving by 5 on both sides (5x/5 = 30/5). Step 3: x = 6.",
  },
]

// These won't work without running them inside the browser
const gameTitle = document.getElementById("game-title")
const scoreDisplay = document.getElementById("score")
const questionNumber = document.getElementById("question-number") // select #question-number  → store in questionNumber
const questionText = document.getElementById("question-text") // select #question-text    → store in questionText
const questionCard = document.getElementById("question-card") // select #question-card    → store in questionCard
const answerList = document.getElementById("answer-list") // select #answer-list      → store in answerList
const nextButton = document.getElementById("next-btn") // select #next-btn         → store in nextBtn
const endScreen = document.getElementById("end-screen") // select #end-screen       → store in endScreen
const explanationText = document.getElementById("explanation-text")
const explanationCard = document.getElementById("explanation-card")
const progressBar = document.getElementById("progress-bar")
const timerBar = document.getElementById("timer-bar")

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

gameTitle.textContent = "⚡ Quick Fire Trivia ⚡"
console.log("First question:", questionText.textContent)
questionNumber.textContent = questionNumber.textContent.toUpperCase()

const firstBtn = answerBtnsNodeList[0]
const firstLi = firstBtn.parentElement

console.log("The first button:", firstBtn)
console.log("Its parent <li>:", firstLi)
console.log("The <ul> that holds all buttons:", firstLi.parentElement)

const totalQuestions = questions.length
let currentIndex = 0
let score = 0

function startGame() {
    progressBar.value = 0
    // Randomize questions & answers to make the trivia more difficult.
    questions.sort(() => Math.random() - 0.5)

    // Loop through every question store its old answer value, shuffle and find the new index of the correct answer
    for (let i = 0; i < questions.length; i++) {
        let quest = questions[i]
        const oldIndex = quest.correct
        const correctAnswer = quest.answers[oldIndex]
        //console.log("Correct Answer:", correctAnswer)
        quest.answers.sort(() => Math.random() - 0.5)
        const newIndex = quest.answers.indexOf(correctAnswer)
        quest.correct = newIndex
        quest.correctValue = correctAnswer
        //console.log("DEBUG: Old correct index:", oldIndex, "Correct value: ",correctAnswer)
        //console.log("DEBUG: New correct index:", newIndex, "Correct value: ",correctAnswer)
    }

    loadQuestion(0)
}

function startTimer(timerAmount) {
    const sub_interval = (100 / timerAmount)
    let timer = setInterval(() => {
        if (timerBar.value == 0) {
            clearInterval(timer) // Clears interval in browser
        }
        timerBar.value -= sub_interval
    }, 1000);
}

function loadQuestion(index) {
    // Starts a 30 second timer for each question
    startTimer(30)
    
    // 1. Get the current question object out of the questions array using index
    let quest = questions[index]

    // 2. Update questionNumber.textContent — should read "Question X of Y"
    //    hint: use index + 1 for the display number, questions.length for the total
    questionNumber.textContent = "Question " + (index+1) + " of " + totalQuestions

    // 3. Update questionText.textContent with the question's text
    questionText.textContent = quest.text

    // 4. Loop over the four answer buttons and for each one:
    //    - Set its textContent to the matching answer from the question object
    //    - Reset its className back to "answer-btn" to clear any leftover .correct / .wrong / .disabled
    //    hint: convert answerBtnsNodeList to a real array first, then use forEach
    const btnArray = Array.from(answerBtnsNodeList)
    for (let i = 0; i < btnArray.length; i++) {
        let btn = btnArray[i]
        btn.textContent = quest.answers[i]
        btn.className = "answer-btn"
    }

    // 5. Hide the next button
    nextButton.className = "hidden"
    explanationCard.classList.add("hidden")

    // 6. Remove the "answered" class from questionCard
    questionCard.classList.remove("answered")

    updateDisplay()
}

answerList.addEventListener("click", (event) => {
  // 1. If the click was not on a BUTTON element, return early and do nothing
  //    hint: check event.target.tagName — it will be the string "BUTTON" if a button was clicked
  
  // 2. Store the clicked button and figure out which index it is in the list
  //    hint: convert answerBtnsNodeList to an array and use .indexOf(event.target)

  // 3. Get the correct answer index from the current question in the data array
  if (event.target.tagName == "BUTTON") {
    const quest = questions[currentIndex]
    const btnArray = Array.from(answerBtnsNodeList)
    const index = btnArray.indexOf(event.target)
    const correctIndex = questions[currentIndex].correct

    //console.log("DEBUG: clicked button index:", index)
    //console.log(correctIndex)

    // 4. Compare: did the player pick the right one?
    //    - If correct: add the "correct" class to the clicked button, increment score,
    //      and update scoreDisplay.textContent
    //    - If wrong: add the "wrong" class to the clicked button,
    //      and add "correct" to the button at the correct index to reveal it
    if (index == correctIndex) {
        event.target.classList.add("correct")
        score++;
        //scoreDisplay.textContent = score
    } else {
        event.target.classList.add("wrong")
        explanationCard.classList.remove("hidden")
        explanationText.textContent = quest.explanation
    }

    // 5. Disable all four answer buttons so the player can't change their answer
    //    hint: convert to a real array and use forEach to add "disabled" to each
    for (let i = 0; i < btnArray.length; i++) {
        btnArray[i].classList.add("disabled")
    }

    // 6. Add "answered" to questionCard and remove "hidden" from nextBtn
    questionCard.classList.add("answered")
    nextButton.classList.remove("hidden")
    console.log(event.target)
    console.log(event.currentTarget)

    // Why does clicking a button inside #answer-list trigger this listener?
    // Answer: Because when an event is triggered it begins to bubble up and if that event exists
    //  in one of the parents it will trigger there.

    // What is the difference between event.target and event.currentTarget here?
    // event.target  → The thing that triggered the event 
    // event.currentTarget → The parent of the thing that triggered the event
    updateDisplay()
  } else {
    return 0
  }
})

nextButton.addEventListener("click", () => {
  // 1. Increment currentIndex
  currentIndex++
  if (currentIndex < questions.length) {
    // 2. If there are more questions left (currentIndex < questions.length):
    //    - Call loadQuestion with the updated index
    loadQuestion(currentIndex)
  } else {
    // 3. Otherwise the game is over — call showEndScreen()
    showEndScreen()
  }
  updateDisplay()
})

function updateDisplay() {
    // Update score
    scoreDisplay.textContent = score

    // Update progress bar
    const percentage = (currentIndex / totalQuestions) * 100
    progressBar.value = percentage
    
}

function showEndScreen() {
  // 1. Hide the question card
  questionCard.classList.add("hidden")

  // 2. Show the end screen (it started with class="hidden" — remove that now)
  endScreen.classList.remove("hidden")

  // 3. Create an <h2> and set its textContent to show the final score
  //    e.g. "You scored 3 out of 5"
  //    hint: use the score and questions.length variables
  const percentage = (score / totalQuestions) * 100
  const finalScore = document.createElement('h2')
  finalScore.textContent = "You got a score of " + score + "/" + totalQuestions + " (" + percentage +"%)"

  // 4. Create a <p> for an encouragement message
  //    Write a conditional with at least two different messages
  //    (e.g. one for a perfect score, one for passing, one for failing)
  const message = document.createElement('h2')
  if (percentage >= 100) {
    message.textContent = "You got a perfect score!"
  } else if (percentage < 100 && percentage > 50) {
    message.textContent = "You passed!"
  } else {
    message.textContent = "You failed..."
  }

  // 5. Create a <button>, set its id to "restart-btn" and its textContent to "Play Again"
  const restart = document.createElement('button')
  restart.id = "restart-btn"
  restart.textContent = "Play Again"

  // 6. Append all three elements to endScreen
  //    note: createElement builds the node in memory — appendChild is what puts it on the page
  endScreen.appendChild(finalScore)
  endScreen.appendChild(message)
  endScreen.appendChild(restart)
}

endScreen.addEventListener("click", (event) => {
  // 1. Return early if the clicked element is not the restart button
  //    hint: check event.target.id
  //    think: why can't we just do document.getElementById("restart-btn") at the top of the file?
  //    (my answer: because it doesn't exist yet.)
  if (event.target.id == "restart-btn") {
    // 2. Reset both state variables (score and currentIndex) to 0
    //    - Also update scoreDisplay.textContent so the header reflects the reset
    score = 0
    currentIndex = 0
    scoreDisplay.textContent = score

    // 3. Clear everything showEndScreen built
    //    hint: setting endScreen.innerHTML to "" removes all child elements at once
    endScreen.innerHTML = ""

    // 4. Bring the question card back
    questionCard.classList.remove("answered")
    questionCard.classList.remove("hidden")

    // 5. Load the first question
    // loadQuestion(0)
    startGame()
  } else {
    return 0
  }
})

startGame()