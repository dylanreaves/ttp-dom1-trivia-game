const questions = [
  {
    text: "Who invented the World Wide Web?",
    answers: [
      "Tim Berners-Lee",
      "Bill Gates",
      "Linus Torvalds",
      "Ada Lovelace"
    ],
    correct: 0  // index of the correct answer in the answers array
  },
  {
    text: "Question 2 test",
    answers: [
      "A",
      "B",
      "C",
      "D"
    ],
    correct: 1  // index of the correct answer in the answers array
  },
  {
    text: "Question 3 test",
    answers: [
      "A",
      "B",
      "C",
      "D"
    ],
    correct: 2  // index of the correct answer in the answers array
  },
  {
    text: "Question 4 test",
    answers: [
      "A",
      "B",
      "C",
      "D"
    ],
    correct: 3  // index of the correct answer in the answers array
  },
  {
    text: "Question 5 Test",
    answers: [
      "A",
      "B",
      "C",
      "D"
    ],
    correct: 2  // index of the correct answer in the answers array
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

let currentIndex = 0
let score = 0

function loadQuestion(index) {
    // 1. Get the current question object out of the questions array using index
    let quest = questions[index]

    // 2. Update questionNumber.textContent — should read "Question X of Y"
    //    hint: use index + 1 for the display number, questions.length for the total
    questionNumber.textContent = "Question " + (index+1) + " of " + questions.length

    // 3. Update questionText.textContent with the question's text
    questionText.text = quest.text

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

    // 6. Remove the "answered" class from questionCard
    questionCard.classList.remove("answered")
}

answerList.addEventListener("click", (event) => {
  // 1. If the click was not on a BUTTON element, return early and do nothing
  //    hint: check event.target.tagName — it will be the string "BUTTON" if a button was clicked
  
  // 2. Store the clicked button and figure out which index it is in the list
  //    hint: convert answerBtnsNodeList to an array and use .indexOf(event.target)

  // 3. Get the correct answer index from the current question in the data array
  if (event.target.tagName == "BUTTON") {
    const btnArray = Array.from(answerBtnsNodeList)
    const index = btnArray.indexOf(event.target)
    const correctIndex = questions[currentIndex].correct

    // 4. Compare: did the player pick the right one?
    //    - If correct: add the "correct" class to the clicked button, increment score,
    //      and update scoreDisplay.textContent
    //    - If wrong: add the "wrong" class to the clicked button,
    //      and add "correct" to the button at the correct index to reveal it
    if (index == correctIndex) {
        event.target.classList.add("correct")
        score++;
    } else {
        event.target.classList.add("wrong")
    }

    // 5. Disable all four answer buttons so the player can't change their answer
    //    hint: convert to a real array and use forEach to add "disabled" to each
    for (let i = 0; i < btnArray.length; i++) {
        btnArray[i].classList.add("disabled")
    }

    // 6. Add "answered" to questionCard and remove "hidden" from nextBtn
    questionCard.classList.add("answered")
    nextButton.remove("hidden")
    console.log(event.target)
    console.log(event.currentTarget)

    // Why does clicking a button inside #answer-list trigger this listener?
    // Answer: Because when an event is triggered it begins to bubble up and if that event exists
    //  in one of the parents it will trigger there.

    // What is the difference between event.target and event.currentTarget here?
    // event.target  → The thing that triggered the event 
    // event.currentTarget → The parent of the thing that triggered the event
  } else {
    return 0
  }
})

loadQuestion(0)