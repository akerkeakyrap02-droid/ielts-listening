// EDIT THIS FILE to add tasks.
// Put your Google Apps Script web app URL between the quotes to collect results.
const RESULTS_URL = "";

const TASKS = [
  {
    title: "Library membership",
    type: "Form completion",
    tip: "Read the gaps first and guess what kind of word is missing.",
    audio: "",   // e.g. "audio/my-recording.mp3". Empty = computer voice reads the script.
    questions: `Write ONE WORD AND/OR A NUMBER.
1. Surname: ______
2. Monthly fee: £______`,
    answers: ["Harper", "6|six"],   // use | for other accepted answers
    script: `Woman: I'd like to join the library. My surname is Harper.
Man: Thank you. It's six pounds a month.`
  },
  // To add a task, copy everything from { to }, above, and paste it here.
];
