const questions = [
  {
    text: "Who invented the World Wide Web?",
    answers: [
      "Tim Berners-Lee",
      "Bill Gates",
      "Linus Torvalds",
      "Ada Lovelace"
    ],
    correct: 0,
    correctValue: "",
    explanation: "Tim Berners-Lee invented the World Wide Web in 1989 while working at CERN.",
  },
  {
    text: "How many continents are there on Earth?",
    answers: [
      "7",
      "6",
      "9",
      "8"
    ],
    correct: 0,
    correctValue: "",
    explanation: "There are 7 continents: Africa, Antarctica, Asia, Australia, Europe, North America, and South America.",
  },
  {
    text: "What does CPU stand for?",
    answers: [
      "Core Power Unit",
      "Computer Preprocessor Unit",
      "Central Processing Unit",
      "Control Protocol Unit"
    ],
    correct: 2,
    correctValue: "",
    explanation: "CPU stands for Central Processing Unit. It is one of the main parts of a computer that processes instructions.",
  },
  {
    text: "What country is often credited with inventing French fries?",
    answers: [
      "Ireland",
      "United States",
      "France",
      "Belgium"
    ],
    correct: 3,
    correctValue: "",
    explanation: "Belgium is often credited with the origin of French fries, even though the name includes the word French.",
  },
  {
    text: "Solve for x: 5x - 10 = 20",
    answers: [
      "5",
      "2",
      "6",
      "4"
    ],
    correct: 2,
    correctValue: "",
    explanation: "Add 10 to both sides to get 5x = 30. Then divide both sides by 5. The answer is x = 6.",
  },
  {
    text: "What planet is known as the Red Planet?",
    answers: [
      "Venus",
      "Mars",
      "Jupiter",
      "Mercury"
    ],
    correct: 1,
    correctValue: "",
    explanation: "Mars is called the Red Planet because iron oxide on its surface gives it a reddish color.",
  },
  {
    text: "What is the largest ocean on Earth?",
    answers: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Arctic Ocean",
      "Pacific Ocean"
    ],
    correct: 3,
    correctValue: "",
    explanation: "The Pacific Ocean is the largest ocean on Earth.",
  },
  {
    text: "What gas do plants absorb from the atmosphere during photosynthesis?",
    answers: [
      "Oxygen",
      "Carbon Dioxide",
      "Nitrogen",
      "Hydrogen"
    ],
    correct: 1,
    correctValue: "",
    explanation: "Plants absorb carbon dioxide during photosynthesis and release oxygen.",
  },
  {
    text: "Who wrote Romeo and Juliet?",
    answers: [
      "Charles Dickens",
      "William Shakespeare",
      "Mark Twain",
      "Jane Austen"
    ],
    correct: 1,
    correctValue: "",
    explanation: "Romeo and Juliet was written by William Shakespeare.",
  },
  {
    text: "What is the capital city of Japan?",
    answers: [
      "Kyoto",
      "Osaka",
      "Tokyo",
      "Hiroshima"
    ],
    correct: 2,
    correctValue: "",
    explanation: "Tokyo is the capital city of Japan.",
  },
  {
    text: "Which organ pumps blood through the human body?",
    answers: [
      "Brain",
      "Lungs",
      "Heart",
      "Liver"
    ],
    correct: 2,
    correctValue: "",
    explanation: "The heart pumps blood through the body using the circulatory system.",
  },
  {
    text: "What is H2O commonly known as?",
    answers: [
      "Salt",
      "Water",
      "Oxygen",
      "Hydrogen"
    ],
    correct: 1,
    correctValue: "",
    explanation: "H2O is the chemical formula for water.",
  },
  {
    text: "Which language is mainly used to style web pages?",
    answers: [
      "HTML",
      "CSS",
      "Python",
      "SQL"
    ],
    correct: 1,
    correctValue: "",
    explanation: "CSS is used to style web pages by changing colors, layout, spacing, fonts, and more.",
  },
  {
    text: "What is the smallest prime number?",
    answers: [
      "0",
      "1",
      "2",
      "3"
    ],
    correct: 2,
    correctValue: "",
    explanation: "2 is the smallest prime number because it is only divisible by 1 and itself.",
  },
  {
    text: "How many sides does a triangle have?",
    answers: [
      "2",
      "3",
      "4",
      "5"
    ],
    correct: 1,
    correctValue: "",
    explanation: "A triangle has 3 sides.",
  },
  {
    text: "What is the freezing point of water in Celsius?",
    answers: [
      "0°C",
      "32°C",
      "100°C",
      "-10°C"
    ],
    correct: 0,
    correctValue: "",
    explanation: "Water freezes at 0 degrees Celsius under normal conditions.",
  },
  {
    text: "Who was the first president of the United States?",
    answers: [
      "Abraham Lincoln",
      "George Washington",
      "Thomas Jefferson",
      "John Adams"
    ],
    correct: 1,
    correctValue: "",
    explanation: "George Washington was the first president of the United States.",
  },
  {
    text: "What is the largest planet in our solar system?",
    answers: [
      "Earth",
      "Saturn",
      "Jupiter",
      "Neptune"
    ],
    correct: 2,
    correctValue: "",
    explanation: "Jupiter is the largest planet in our solar system.",
  },
  {
    text: "Which animal is known as the King of the Jungle?",
    answers: [
      "Tiger",
      "Elephant",
      "Lion",
      "Gorilla"
    ],
    correct: 2,
    correctValue: "",
    explanation: "The lion is commonly called the King of the Jungle.",
  },
  {
    text: "What is the main language spoken in Brazil?",
    answers: [
      "Spanish",
      "Portuguese",
      "French",
      "English"
    ],
    correct: 1,
    correctValue: "",
    explanation: "Portuguese is the main language spoken in Brazil.",
  },
  {
    text: "What does HTML stand for?",
    answers: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperTool Multi Language",
      "HomeText Markup Language"
    ],
    correct: 0,
    correctValue: "",
    explanation: "HTML stands for HyperText Markup Language. It is used to structure content on web pages.",
  },
  {
    text: "What is the square root of 64?",
    answers: [
      "6",
      "7",
      "8",
      "9"
    ],
    correct: 2,
    correctValue: "",
    explanation: "The square root of 64 is 8 because 8 × 8 = 64.",
  },
  {
    text: "Which planet is closest to the Sun?",
    answers: [
      "Venus",
      "Earth",
      "Mercury",
      "Mars"
    ],
    correct: 2,
    correctValue: "",
    explanation: "Mercury is the planet closest to the Sun.",
  },
  {
    text: "What is the capital city of France?",
    answers: [
      "Paris",
      "Rome",
      "Madrid",
      "Berlin"
    ],
    correct: 0,
    correctValue: "",
    explanation: "Paris is the capital city of France.",
  },
  {
    text: "Which part of the plant absorbs water from the soil?",
    answers: [
      "Leaves",
      "Stem",
      "Flowers",
      "Roots"
    ],
    correct: 3,
    correctValue: "",
    explanation: "Roots absorb water and nutrients from the soil.",
  },
  {
    text: "What is the result of 12 × 12?",
    answers: [
      "124",
      "144",
      "132",
      "156"
    ],
    correct: 1,
    correctValue: "",
    explanation: "12 multiplied by 12 equals 144.",
  },
  {
    text: "Which famous scientist developed the theory of relativity?",
    answers: [
      "Isaac Newton",
      "Albert Einstein",
      "Galileo Galilei",
      "Nikola Tesla"
    ],
    correct: 1,
    correctValue: "",
    explanation: "Albert Einstein developed the theory of relativity.",
  },
  {
    text: "What is the chemical symbol for gold?",
    answers: [
      "Go",
      "Gd",
      "Au",
      "Ag"
    ],
    correct: 2,
    correctValue: "",
    explanation: "The chemical symbol for gold is Au.",
  },
  {
    text: "Which instrument is used to measure temperature?",
    answers: [
      "Thermometer",
      "Barometer",
      "Compass",
      "Ruler"
    ],
    correct: 0,
    correctValue: "",
    explanation: "A thermometer is used to measure temperature.",
  },
  {
    text: "What is the largest land animal?",
    answers: [
      "Hippopotamus",
      "African Elephant",
      "Giraffe",
      "Rhinoceros"
    ],
    correct: 1,
    correctValue: "",
    explanation: "The African elephant is the largest land animal.",
  }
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
const timerCard = document.getElementById("timer-display")
const timerBar = document.getElementById("timer-bar")
const timeText = document.getElementById("time-left")
const timeOutMessage = document.getElementById("time-out-message")

const answerBtnsCollection = document.getElementsByClassName("answer-btn")
const answerBtnsNodeList = document.querySelectorAll(".answer-btn") // select ".answer-btn" using querySelectorAll → store in answerBtnsNodeList

// getElementsByClassName returns an HTMLCollection.
// querySelectorAll returns a NodeList.
// To use .map() on either, convert with Array.from() or [...collection] to turn it into an array.
const btnArray = Array.from(answerBtnsNodeList)

/*console.log(answerBtnsCollection)
console.log(answerBtnsNodeList)

console.log(answerBtnsCollection.map)
console.log(answerBtnsNodeList.forEach)

console.log(btnArray) */

gameTitle.textContent = "⚡ Quick Fire Trivia ⚡"
// console.log("First question:", questionText.textContent)
questionNumber.textContent = questionNumber.textContent.toUpperCase()

const firstBtn = answerBtnsNodeList[0]
const firstLi = firstBtn.parentElement

/*console.log("The first button:", firstBtn)
console.log("Its parent <li>:", firstLi)
console.log("The <ul> that holds all buttons:", firstLi.parentElement)*/

const totalQuestions = 10
let currentIndex = 0
let score = 0
let currentTimer = null

function setVisible(doc, visible) {
  if (typeof(doc) == "object" && doc.classList) {
    if (visible) {
      doc.classList.remove("hidden")
    } else {
      doc.classList.add("hidden")
    }
  }
}

function startGame() {
    // Reset elements back to their default
    progressBar.value = 0
    setVisible(endScreen, false)
    setVisible(explanationCard, false)

    // Randomize questions & answers to make the trivia more difficult.
    questions.sort(() => Math.random() - 0.5)

    // Loop through every question store its old answer value, shuffle and find the new index of the correct answer
    for (let i = 0; i < totalQuestions; i++) {
        let quest = questions[i]
        const oldIndex = quest.correct
        const correctAnswer = quest.answers[oldIndex]
        //console.log("Correct Answer:", correctAnswer)
        quest.answers.sort(() => Math.random() - 0.5)

        // After sorting find new index for the correctAnswer.
        const newIndex = quest.answers.indexOf(correctAnswer)
        quest.correct = newIndex
        quest.correctValue = correctAnswer

        //console.log("DEBUG: Old correct index:", oldIndex, "Correct value: ",correctAnswer)
        //console.log("DEBUG: New correct index:", newIndex, "Correct value: ",correctAnswer)
    }

    // Load the first question.
    loadQuestion(0)
}

function loadQuestion(index) {
    timeOutMessage.classList.add("hidden")
    timerCard.classList.remove("disabled")
    timerBar.classList.remove("disabled")

    // Start a 20 second timer for each question
    startTimer(20)
    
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
    enableAnswerButtons(btnArray, quest)

    // 5. Hide the next button
    // nextButton.classList.add("hidden")
    // explanationCard.classList.add("hidden")
    setVisible(nextButton, false)
    setVisible(explanationCard, false)

    // 6. Remove the "answered" class from questionCard
    questionCard.classList.remove("answered")
    //console.log("Loaded Question")

    updateDisplay()
}

function startTimer(timerAmount) {
  // If there is already a timer running, clear it before starting a new one
  stopTimer()

  let timeLeft = timerAmount
  timerBar.value = 100
  timeText.textContent = timeLeft + 's'

  const sub_interval = (100 / timerAmount)
  let timer = setInterval(() => {
      timeLeft -= 1
      timeText.textContent = timeLeft + 's'
      timerBar.value -= sub_interval

      if (timerBar.value == 0) {
          clearInterval(timer) // Clears interval in browser
          onTimeRanOut() // Calls the function to handle when time runs out
      }
  }, 1000);
  currentTimer = timer
  return currentTimer
}

function stopTimer() {
  // Stop the current timer if it's running and pause the timer bar
  if (currentTimer) {
      clearInterval(currentTimer)
  }
}

function onTimeRanOut() {
    // Just incase, make sure the timer is stopped and the timer bar is paused
    stopTimer()

    timeOutMessage.classList.remove("hidden")
    timerCard.classList.add("disabled")
    timerBar.classList.add("disabled")
    //timeText.textContent += " - (Ran out of time!)"

    // 1. Disable all answer buttons so the player can't click them after time is up
    const btnArray = Array.from(answerBtnsNodeList)
    disableAnswerButtons(btnArray)

    // Unhide the next button and add "answered" to questionCard so the player can move on
    // nextButton.classList.remove("hidden")
    setVisible(nextButton, true)
    questionCard.classList.add("answered")
}

// Enables answer buttons and can reset them back to their defaults
function enableAnswerButtons(btnArray, quest, notDefault) {
  for (let i = 0; i < btnArray.length; i++) {
    btnArray[i].textContent = quest.answers[i]
    if (notDefault) {
      btnArray[i].classList.remove("disabled")
      //console.log(btnArray[i].classList)
    } else {
      btnArray[i].className = "answer-btn"
      //console.log(btnArray[i].classList)
    }
    btnArray[i].textContent = quest.answers[i]
  }
}

// Disables answer buttons
function disableAnswerButtons(btnArray) {
  for (let i = 0; i < btnArray.length; i++) {
      btnArray[i].classList.add("disabled")
      //console.log(btnArray[i].classList)
  }
}

answerList.addEventListener("click", (event) => {
  // 1. If the click was not on a BUTTON element, return early and do nothing
  //    hint: check event.target.tagName — it will be the string "BUTTON" if a button was clicked

  if (event.target.tagName == "BUTTON") {
    const quest = questions[currentIndex]
    // 2. Store the clicked button and figure out which index it is in the list
    //    hint: convert answerBtnsNodeList to an array and use .indexOf(event.target)
    const btnArray = Array.from(answerBtnsNodeList)
    const index = btnArray.indexOf(event.target)

    // 3. Get the correct answer index from the current question in the data array
    const correctIndex = questions[currentIndex].correct

    // Stop the timer when an answer is clicked
    stopTimer()

    // 4. Compare: did the player pick the right one?
    //    - If correct: add the "correct" class to the clicked button, increment score,
    //      and update scoreDisplay.textContent
    //    - If wrong: add the "wrong" class to the clicked button,
    //      and add "correct" to the button at the correct index to reveal it
    if (index == correctIndex) {
        event.target.classList.add("correct")
        score++;
        // scoreDisplay.textContent = score
    } else {
        event.target.classList.add("wrong")
    }
    setVisible(explanationCard, true)
    explanationText.textContent = quest.explanation

    // 5. Disable all four answer buttons so the player can't change their answer
    //    hint: convert to a real array and use forEach to add "disabled" to each
    disableAnswerButtons(btnArray)

    // 6. Add "answered" to questionCard and remove "hidden" from nextBtn
    questionCard.classList.add("answered")
    setVisible(nextButton, true)  //nextButton.classList.remove("hidden")
    console.log(event.target)
    console.log(event.currentTarget)

    // Why does clicking a button inside #answer-list trigger this listener?
    // Answer: Because when an event is triggered it begins to bubble up and if that event exists
    //  in one of the parents it will trigger there.

    // What is the difference between event.target and event.currentTarget here?
    // event.target  → The thing that triggered the event 
    // event.currentTarget → The parent of the thing that triggered the event
    console.log("Updating dislay?")
    updateDisplay()
  } else {
    return 0
  }
})

nextButton.addEventListener("click", () => {
  // 1. Increment currentIndex
  currentIndex++
  if (currentIndex < totalQuestions) {
    // 2. If there are more questions left (currentIndex < questions.length):
    //    - Call loadQuestion with the updated index
    loadQuestion(currentIndex)
  } else {
    // 3. Otherwise the game is over — call showEndScreen()
    showEndScreen()
  }
  updateDisplay()
})

function updateProgressBar() {
  // Update progress bar
  const startingValue = (1/totalQuestions * 100)  // Fills enough space for the first question
  const percentage = (currentIndex / totalQuestions) * 100
  progressBar.value = startingValue + percentage
}

function updateDisplay() {
    // Update score
    scoreDisplay.textContent = score

    // Update progress bar
    updateProgressBar()

    // Update question textlabel
    questionNumber.textContent = "Question " + (currentIndex+1) + " of " + totalQuestions

    // If we are on the last question change the nextButton to "Finish Quiz"
    if (currentIndex >= (totalQuestions-1)) {
      nextButton.textContent = "Finish Quiz →"
    } else {
      nextButton.textContent = "Next Question →"
    }
}

function showEndScreen() {
  // 1. Hide the question card
  setVisible(questionCard, false)   //questionCard.classList.add("hidden")
  setVisible(explanationCard, false)  //explanationCard.classList.add("hidden")

  // 2. Show the end screen (it started with class="hidden" — remove that now)
  setVisible(endScreen, true)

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
    message.classList.add("passed")
  } else if (percentage < 100 && percentage > 50) {
    message.textContent = "You passed!"
    message.classList.add("passed")
  } else {
    message.textContent = "You failed..."
    message.classList.add("failed")
  }

  // 5. Create a <button>, set its id to "restart-btn" and its textContent to "Play Again"
  const restart = document.createElement('button')
  restart.id = "restart-btn"
  restart.textContent = "Play Again →"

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
    setVisible(questionCard, true)  // questionCard.classList.remove("hidden")

    // 5. Load the first question / Restart the game.
    startGame()
  } else {
    return 0
  }
})

startGame()