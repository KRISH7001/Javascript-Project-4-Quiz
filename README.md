#                                                                   𝒬𝓊𝒾𝓏 𝒜𝓅𝓅 🧠
### An Interactive Web Basics Quiz with Timers

A timed quiz with 10 questions on HTML, CSS and JavaScript, with two countdown rings, a progress bar and a full answer review at the end.

> 🎥



https://github.com/user-attachments/assets/0d047301-9884-4ff8-8d64-76a5d8a7eac5




---

## 📌 About The Project

This is a JavaScript-based quiz app that tests basic knowledge of web development. Each question has its own 20-second timer, and the whole quiz has a 4-minute limit.

It was built using **HTML, CSS and JavaScript**, focusing on DOM manipulation, arrays and objects, event handling and timing functions. The correct answers are not shown while you play. They are revealed only at the end, in the review.

---

## ✨ Features

- **10 Questions:** 3 on HTML, 4 on CSS and 3 on JavaScript.
- **Question Timer:** A ring counts down 20 seconds for each question. It turns orange and then red as time runs low.
- **Total Timer:** A second ring counts down the 4-minute limit for the whole quiz.
- **Progress Bar:** Shows how many questions you have answered.
- **Previous & Next Buttons:** Go back and change an answer while the question's time has not run out.
- **Auto Move:** When a question's time ends, the quiz moves on and locks that answer.
- **Result Screen:** Shows your score, correct answers, unanswered questions and time used.
- **Review Button:** Shows or hides every question with your answer and the correct answer.
- **Dark Green Design:** A deep green background with orange accents.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Project structure |
| CSS3 | Styling, layout and ring animation |
| JavaScript | Quiz logic, timers and DOM manipulation |
| SVG | The circular timer rings |

---

## 📂 Project Structure

```
Project-4/
│
├── css/
│   └── style.css
│
├── js/
│   └── quiz.js
│
└── quiz.html
```

---

## ⚙️ How It Works

The quiz stores its questions in a JavaScript **array of objects**. Each object holds a topic, the question, four options and the number of the correct option:

```javascript
var questions = [
  {
    topic: "HTML",
    question: "Which tag defines the largest heading?",
    options: ["<h6>", "<h1>", "<head>", "<header>"],
    answer: 1
  }
  // ...
];
```

JavaScript then:

1. Builds the option buttons for the current question with the **DOM**.
2. Saves your choices in a `userAnswers` array (`-1` means no answer yet).
3. Keeps the time left for every question in a `questionTimes` array.
4. Uses `setInterval()` to run a `tick()` function every second, which lowers both timers and moves to the next question when time is up.
5. Draws each ring by changing the SVG `stroke-dashoffset` as the time goes down.
6. Compares `userAnswers` with the correct answers when the quiz ends and builds the review list.
7. Listens for **click** events on the options, the Previous and Next buttons, and the Review button.

---

## 🎯 Learning Objectives

This project helped me practise:

- JavaScript arrays and objects
- DOM selection and manipulation
- Event listeners and event handling
- Functions, loops and conditional statements
- `setInterval()` and `clearInterval()`
- SVG circles and CSS transitions
- Connecting HTML, CSS and JavaScript

---

## 👨‍💻 Author

**KRISH SAPARIYA**
