export const questions = [
  {
    prompt: "What color is the sky?",
    type: "multiple-choice",
    choices: ["Blue", "Red", "Orange", "Yellow"],
    correct: 0,
  },
  {
    prompt: "Multi-Question: What stationary items are used to write?",
    type: "multiple-answer",
    choices: ["Pen", "Toothbrush", "Pencil", "Stapler"],
    correct: [0, 2],
  },
  {
    prompt: "True/False: Juniper Farr is a good programmer.",
    type: "true-false",
    choices: ["True", "False"],
    correct: 1,
  },
];

/*
Correct Answers:
Q1: 0
Q2: [0,2]
Q3: 1
*/