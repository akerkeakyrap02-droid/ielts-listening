// EDIT THIS FILE to add tasks.
// Put your Google Apps Script web app URL between the quotes to collect results.
const RESULTS_URL = "";

const TASKS = [
  {
    title: "1. At the hostel",
    type: "Listening for words",
    tip: "Underline key words in the questions. Key words are often stressed.",
    audio: "",
    questions: `Write ONE WORD for each answer.
1. Free every morning: ______
2. Guests can borrow a ______
3. Guests must pay to use the ______`,
    answers: ["breakfast", "bicycle|bike", "laundry"],
    script: `Man: What's included in the price?
Woman: You get breakfast every morning at no cost. You can also borrow a bicycle for free. We have a laundry too, but you pay a small fee for that.`
  },
  {
    title: "2. Numbers, dates and times",
    type: "Listening for numbers",
    tip: "Write each number as soon as you hear it.",
    audio: "",
    questions: `Write the number, date or time.
1. Date: ______
2. Price: $______
3. Time: ______
4. Phone number: ______`,
    answers: ["March 14|14 March|14th March|March 14th", "18.50", "7:45|7.45|quarter to eight", "5552981|555 2981|555-2981"],
    script: `The course starts on March the fourteenth. A ticket costs eighteen dollars and fifty cents. The doors open at a quarter to eight. For details, call five five five, two nine eight one.`
  },
  {
    title: "3. Gym membership",
    type: "Form completion",
    tip: "Read the words before and after each gap. The gaps follow the order of the conversation.",
    audio: "",
    questions: `Write ONE WORD AND/OR A NUMBER.
1. Surname: ______
2. Address: ______ Park Road
3. Membership type: ______
4. Start date: 1st ______`,
    answers: ["Dawson", "27", "student", "September"],
    script: `Woman: Can I have your surname, please?
Man: It's Dawson. D, A, W, S, O, N.
Woman: And your address?
Man: Twenty-seven Park Road.
Woman: Which membership would you like?
Man: I was thinking of the full one, but I'm at university, so the student one, please.
Woman: When would you like to start?
Man: On the first of September.`
  },
  {
    title: "4. Evening classes",
    type: "Table completion",
    tip: "Check the column heading to see what kind of word you need.",
    audio: "",
    questions: `Write ONE WORD AND/OR A NUMBER.
Course | Day | Price
Photography | 1. ______ | $80
Cooking | Thursday | $2. ______
3. ______ | Friday | $60`,
    answers: ["Monday", "95", "Painting"],
    script: `Our photography class meets on Monday evenings and costs eighty dollars. Cooking is on Thursdays. Because food is included, it costs ninety-five dollars. Finally, on Fridays we have painting for sixty dollars.`
  },
  {
    title: "5. Summer camp",
    type: "Choose TWO from a list",
    tip: "Listen for words with a similar meaning to the options. Write the letters in A to E order.",
    audio: "",
    questions: `Which TWO activities does the girl want to do?
A water sports
B hiking
C cooking
D crafts
E watching birds
1. First letter: ______
2. Second letter: ______`,
    answers: ["A", "D"],
    script: `Man: What would you like to do at camp? There are long walks in the hills.
Girl: My legs get tired, so no thanks. I love swimming and boating, so sign me up for those.
Man: Bird watching?
Girl: Not really. But I'd like to learn to make things, like bags and bracelets.`
  },
  {
    title: "6. City library tour",
    type: "Sentence completion",
    tip: "Decide if you need a noun, verb or adjective before you listen.",
    audio: "",
    questions: `Write NO MORE THAN TWO WORDS.
1. The building was once a ______.
2. The children's section is on the ______.
3. Visitors are not allowed to ______ inside.`,
    answers: ["post office", "second floor", "eat"],
    script: `Welcome to the city library. Many people think this building used to be a bank, but it was actually a post office. Adult books are on the first floor, and children will find their section on the second floor. You may bring bottled water, but please don't eat inside.`
  },
  {
    title: "7. Finding your way",
    type: "Map labelling",
    tip: "Find the starting point first and listen for direction words.",
    audio: "",
    questions: `You are at the main gate, facing north. Choose A, B or C.
A on your left
B on your right
C straight ahead, at the end of the path
1. Cafe: ______
2. Gift shop: ______
3. Lake: ______`,
    answers: ["B", "A", "C"],
    script: `You're standing at the main gate. The building on your right is the cafe. Opposite it, on your left, you'll see the gift shop. If you walk straight ahead to the end of the path, you'll reach the lake.`
  },
  {
    title: "8. Museum visit",
    type: "Short answer",
    tip: "Look at the question word: when, where, how much.",
    audio: "",
    questions: `Write NO MORE THAN THREE WORDS AND/OR A NUMBER.
1. What day is the museum closed? ______
2. How long is the guided tour? ______
3. Where can visitors leave bags? ______`,
    answers: ["Monday|Mondays|on Monday|on Mondays", "40 minutes|forty minutes", "front desk|the front desk|at the front desk"],
    script: `We're open from Tuesday to Sunday, and closed on Mondays. The guided tour lasts forty minutes. Please leave large bags at the front desk.`
  },
  {
    title: "9. Group project",
    type: "Multiple choice",
    tip: "Speakers may change their minds. Wait for the final answer.",
    audio: "",
    questions: `Choose A, B or C.
1. The topic will be: A transport  B recycling  C water  ______
2. They will collect data by: A interviews  B a survey  C reading  ______
3. They will meet on: A Tuesday  B Wednesday  C Friday  ______`,
    answers: ["B", "A", "C"],
    script: `Woman: Shall we do our project on transport?
Man: Too many groups are doing that. What about recycling?
Woman: Good. We could send out a survey.
Man: People never answer them. Let's interview students instead.
Woman: All right. Can we meet on Wednesday?
Man: I work then. Friday?
Woman: Friday it is.`
  },
  {
    title: "10. Part-time jobs",
    type: "Matching",
    tip: "Paraphrase the options before you listen.",
    audio: "",
    questions: `What is the problem with each job?
A the pay is low
B it is too far away
C it is at weekends
1. Waiter: ______
2. Shop assistant: ______
3. Tutor: ______`,
    answers: ["C", "A", "B"],
    script: `Man: The waiter job sounds fun, but I'd have to work every Saturday and Sunday. The shop is close to my flat, but they hardly pay anything. Tutoring pays well, but it takes an hour and a half to get there.`
  },
  {
    title: "11. Two animals",
    type: "Classification",
    tip: "You can use a letter more than once.",
    audio: "",
    questions: `Choose A (frog) or B (toad).
1. Has smooth skin: ______
2. Has dry, bumpy skin: ______
3. Usually has longer legs: ______`,
    answers: ["A", "B", "A"],
    script: `Frogs and toads look alike, but there are differences. A frog's skin is smooth and moist, while a toad's is dry and bumpy. Frogs usually have long legs for jumping. Toads have shorter ones.`
  },
  {
    title: "12. Healthy sleep",
    type: "Note completion",
    tip: "Notes follow the order of the talk. If you miss one, move on.",
    audio: "",
    questions: `Write ONE WORD AND/OR A NUMBER.
1. Teenagers need about ______ hours of sleep
2. Sleep improves ______
3. Avoid using ______ before bed`,
    answers: ["9|nine", "memory", "phones|screens"],
    script: `Today's topic is sleep. Most teenagers need about nine hours a night. Good sleep helps your memory, so you remember what you studied. To sleep better, don't use phones just before bed.`
  },
  {
    title: "13. How paper is recycled",
    type: "Flowchart completion",
    tip: "The word in the gap must fit the grammar of the sentence.",
    audio: "",
    questions: `Write ONE WORD.
Used paper is 1. ______
↓
It is mixed with 2. ______
↓
The ink is removed
↓
The paper is pressed and 3. ______`,
    answers: ["collected", "water", "dried"],
    script: `First, used paper is collected from homes and offices. Next, it is mixed with water to make a soft pulp. Then the ink is removed. Finally, the new sheets are pressed and dried.`
  },
];
