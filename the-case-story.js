/* The Case — story data. Edit dates/XP in CASE_CONFIG; chapters in CASE_STORY. */
window.CASE_CONFIG = {
  title: "The Silent Bell",
  start: "2026-12-15",            // class XP is counted from this day
  // chapter n opens when BOTH: the date has arrived AND the class has this much XP since `start`
  open: [
    { date: "2026-12-15", xp: 0 },
    { date: "2026-12-18", xp: 300 },
    { date: "2026-12-22", xp: 1000 },
    { date: "2026-12-29", xp: 2000 },
    { date: "2027-01-08", xp: 3000 },
    { date: "2027-01-12", xp: 4000 },   // chapter 6 = make your accusation
    { date: "2027-01-19", xp: 0 }       // chapter 7 = the solution: opens for every class on its date
  ],
  quizXP: 50,       // XP for each chapter quiz answered 3/3 (sent once per chapter)
  accuseXP: 300     // XP for solving the case
};

window.CASE_GLOSSARY = {
  "caretaker": "a person whose job is to look after a building",
  "display case": "a glass box where you show special objects",
  "brass": "a yellow metal, a mix of copper and zinc",
  "crack": "a thin line where something is broken",
  "suspect": "a person who may have done something wrong",
  "alibi": "proof that you were in another place when something happened",
  "key card": "a plastic card that opens a door electronically",
  "log": "a list that records what happens and when",
  "receipt": "a piece of paper that shows you paid for something",
  "workshop": "a place where people make or repair things",
  "clue": "a piece of information that helps you solve a mystery",
  "trolley": "a small vehicle with wheels that you push",
  "rehearsal": "a practice before a performance",
  "witness": "a person who sees something happen",
  "timestamp": "the date and time saved on a photo or file",
  "motive": "the reason why someone does something",
  "urgent": "needing to be done very quickly",
  "grumble": "to complain in a quiet, unhappy way",
  "polish": "to rub something to make it shine",
  "evidence": "facts or objects that show something is true"
};

window.CASE_STORY = [
{
  title: "The bell with a voice",
  text: [
    "Every December, Riverside High has a winter concert. And every year, the concert starts in the same way: the headteacher rings Old Bertha, a big <g>brass</g> bell that is more than one hundred years old. When Old Bertha rings, the whole school goes quiet.",
    "This year you are a reporter for the school newspaper, <i>The Riverside Voice</i>. Your editor, Leo, wants a special story about the bell. 'Find out everything,' he says. 'Who looks after it? Who loves it? Who hates it?'",
    "You start in the music room. Old Bertha sits in a glass <g>display case</g> next to the piano. Ms Okafor, the music teacher, is organising sheet music. 'Bertha is the star of the concert,' she says with a smile. 'The students love her. Well… most of them.'",
    "Priya Shah, the president of the student council, is there too. She is holding a cloth. 'I <g>polish</g>ed the bell last week for the photos in the newspaper,' she explains. 'It took me an hour. I looked at every centimetre of it.' She looks a little worried, but she doesn't say why.",
    "In the corridor you meet Mr Hartley, the <g>caretaker</g>. He is pushing a <g>trolley</g> full of chairs for the concert hall. 'That bell?' he <g>grumble</g>s. 'It's too loud. Every year I get a headache.'",
    "Next you visit the library. Felix Grant, a new student, is reading a book about the history of the town. 'Did you know Old Bertha is worth thousands of euros?' he asks. 'Some collectors would pay a lot for a bell like that.'",
    "Finally, you find Danny Ruiz at football training. Danny plays the drums in the school band. 'Ms Okafor gave the drum solo to someone else this year,' he says angrily. 'So I don't care about the concert. Or the bell.'",
    "You write everything in your notebook. It's a nice story… for now. Because the next morning, Leo runs into the classroom. 'Old Bertha is gone!'"
  ],
  quiz: [
    { q: "What is Old Bertha?", o: ["A music teacher", "An old brass bell", "The school newspaper"], a: 1 },
    { q: "Why does Mr Hartley not like the bell?", o: ["It's too loud", "It's too expensive", "It's too heavy"], a: 0 },
    { q: "Why is Danny angry?", o: ["He lost a football match", "He didn't get the drum solo", "His drums are broken"], a: 1 }
  ],
  clue: { id: "c1", title: "Notebook: the suspects", text: "Ms Okafor (music teacher) · Priya Shah (student council, polished the bell) · Mr Hartley (caretaker, hates the noise) · Felix Grant (new student, knows the bell's value) · Danny Ruiz (drummer, lost his solo)." }
},
{
  title: "The empty case",
  text: [
    "The music room is full of people. The glass <g>display case</g> is open, and it is empty. There are no broken windows and the lock on the case is not damaged. 'Somebody opened it with a key,' says Ms Okafor. 'The key was in my desk.'",
    "The headteacher looks very serious. 'The concert is on Friday. Without Old Bertha, it won't be the same. You two are reporters — help me find out what happened.'",
    "You look carefully inside the case. On the red cloth where the bell stood, you find something strange: a very small piece of yellow metal, the size of a fingernail. It looks like <g>brass</g>.",
    "Leo picks it up. 'Did somebody break the bell?' he asks. 'Or was it already broken?'",
    "You remember the photos for the newspaper. You open them on your phone and zoom in. On the side of Old Bertha there is a thin dark line. A <g>crack</g>! In the photos it's very small, and nobody noticed it… except maybe the person who looked at every centimetre of the bell.",
    "'A cracked bell sounds terrible,' says Ms Okafor quietly. 'And if you ring it hard, the crack can get bigger. It can even break.'",
    "Mr Hartley comes in with his trolley. 'I didn't touch anything,' he says before anyone asks him. 'I only cleaned the floor here yesterday at half past seven, when I locked the building.'",
    "You write down two important facts: the bell had a crack, and the thief used the key from Ms Okafor's desk."
  ],
  quiz: [
    { q: "How did the thief open the display case?", o: ["They broke the glass", "They used a key", "They broke the lock"], a: 1 },
    { q: "What did you find in the case?", o: ["A small piece of brass", "A broken key", "A school card"], a: 0 },
    { q: "What can happen if you ring a cracked bell hard?", o: ["It sounds better", "It can break", "It gets lighter"], a: 1 }
  ],
  clue: { id: "c2", title: "The crack", text: "Old Bertha had a small crack. It's visible in the newspaper photos. A tiny piece of brass was left in the case." }
},
{
  title: "The key card log",
  text: [
    "At Riverside High, the doors open with a <g>key card</g>. Every time someone uses a card, the computer saves the time in a <g>log</g>. The headteacher prints the log for the music room door for the day of the theft.",
    "You read it together with Leo:",
    "<span class='log'>15:10 — Ms Okafor (teacher card)<br>16:05 — Ms Okafor (teacher card)<br>18:42 — Student council (event card)<br>19:30 — Mr Hartley (caretaker card)</span>",
    "'So the last person in the room was Mr Hartley,' says Leo. 'At half past seven!'",
    "'But he says he only cleaned the floor,' you answer. 'And look: somebody opened the door at 18:42 with the student council card. That card is only for preparing events.'",
    "Who has the student council card? You ask at the office. 'The council has one card,' says the secretary. 'This week the president keeps it. Priya Shah.'",
    "Leo is surprised. 'Priya? But she loves the concert more than anyone!'",
    "You check one more thing. The music teacher's desk is next to the door. At 18:42 the room was empty, because Ms Okafor was at the choir <g>rehearsal</g> in the hall. Anyone inside the room could take the key from the desk.",
    "The <g>log</g> doesn't say who held the card. Maybe someone borrowed it. You need more <g>evidence</g>."
  ],
  quiz: [
    { q: "What time did someone open the door with the student council card?", o: ["15:10", "18:42", "19:30"], a: 1 },
    { q: "Who keeps the student council card this week?", o: ["Leo", "Ms Okafor", "Priya"], a: 2 },
    { q: "Where was Ms Okafor at 18:42?", o: ["At the choir rehearsal", "In the music room", "At home"], a: 0 }
  ],
  clue: { id: "c3", title: "The door log", text: "18:42 — music room opened with the student council card (kept by Priya this week). 19:30 — Mr Hartley locked up. Ms Okafor was at choir rehearsal." }
},
{
  title: "Where were you?",
  text: [
    "Now it's time to check the <g>alibi</g>s. You start with the person who said he didn't care about the bell: Danny.",
    "'I was at football training from five to seven,' Danny says. 'Ask the coach.' The coach shows you a photo of the team on her tablet. Danny is in the middle, with mud on his shirt. The <g>timestamp</g> on the photo says 18:45. The football pitch is fifteen minutes from the music room.",
    "'He couldn't open the music room door at 18:42 and be on the pitch at 18:45,' says Leo. 'That's impossible.'",
    "Next, Ms Okafor. Forty students saw her at the choir <g>rehearsal</g> from six to seven o'clock. She didn't leave the hall once. She has a very strong alibi — forty <g>witness</g>es!",
    "Then Mr Hartley. 'Yes, I opened the music room at half past seven,' he says. 'I clean every room before I lock the building. When I went in, I didn't look at the case. Why would I? I was tired.' He shows you his trolley. 'And this trolley carries chairs, not bells.'",
    "Leo thinks for a moment. 'If the bell disappeared at 18:42, Mr Hartley arrived almost an hour later. And he used his own card. A thief doesn't usually leave his name in the log.'",
    "You cross two names out of your notebook. But you add a question: why did Priya look worried in the music room yesterday?"
  ],
  quiz: [
    { q: "Why can't Danny be the thief?", o: ["He was ill at home", "A photo shows him at training at 18:45", "He doesn't have a key"], a: 1 },
    { q: "How many people saw Ms Okafor at the rehearsal?", o: ["Four", "Fourteen", "Forty"], a: 2 },
    { q: "What does Mr Hartley use his trolley for?", o: ["Carrying chairs", "Carrying bells", "Carrying books"], a: 0 }
  ],
  clue: { id: "c4", title: "Alibis", text: "Danny: football photo at 18:45, 15 minutes away. Ms Okafor: 40 witnesses at choir rehearsal. Mr Hartley: arrived at 19:30 with his own card." }
},
{
  title: "Paper never lies",
  text: [
    "There is one more <g>suspect</g>: Felix, the new student who knows how valuable the bell is. You find him in the library again.",
    "'I was here all afternoon,' he says. The librarian agrees. 'Felix arrived at half past six and stayed until a quarter past seven. He borrowed two books.' She shows you the computer: two books were borrowed at 18:40 and 19:05. The library is on the other side of the school.",
    "So Felix has an alibi too. Only one name is left in your notebook… but you still don't understand why.",
    "On your way out, you walk past the student council office. Next to the door there is a bin for paper. Something yellow catches your eye: a <g>receipt</g>. You pick it up.",
    "<span class='log'>SHAH &amp; SONS METALWORK<br>Repair of 1 brass bell — <b>crack</b><br>Status: <b><g>urgent</g></b> · Ready: Friday 10:00<br>Paid: 40 €</span>",
    "Leo reads it twice. 'Shah… like Priya Shah! Her family has a metal <g>workshop</g>!'",
    "'And the bell is ready on Friday at ten,' you say. 'The concert is on Friday evening.'",
    "Now you have all the <g>clue</g>s. Who took Old Bertha? And why? Think carefully before you decide."
  ],
  quiz: [
    { q: "Where was Felix when the music room door opened?", o: ["In the library", "In the music room", "At football training"], a: 0 },
    { q: "Where did you find the receipt?", o: ["In the music room", "In a paper bin", "In the library"], a: 1 },
    { q: "When will the bell repair be ready?", o: ["On Monday", "On Friday at ten", "After the concert"], a: 1 }
  ],
  clue: { id: "c5", title: "The receipt", text: "Shah & Sons Metalwork — repair of 1 brass bell, crack, urgent, ready Friday 10:00. Felix was in the library (books borrowed at 18:40 and 19:05)." }
},
{
  title: "Your accusation",
  accuse: true,
  text: [
    "It's Thursday. The concert is tomorrow. The headteacher calls you and Leo to her office. 'Well, reporters? Who took Old Bertha?'",
    "Look at your clue cards. Choose the person who took the bell, the reason, and the two pieces of <g>evidence</g> that prove it. You only have one try, so think like a detective!"
  ],
  suspects: ["Ms Okafor", "Priya Shah", "Mr Hartley", "Felix Grant", "Danny Ruiz"],
  culprit: 1,
  motives: [
    "To sell the bell to a collector",
    "To ruin the concert because of the drum solo",
    "To repair the crack secretly so the bell could ring at the concert",
    "Because the bell was too loud"
  ],
  motive: 2,
  evidence: ["c3", "c5"],   // the door log + the receipt (either order). c2 (the crack) also accepted as a 2nd piece.
  evidenceAlso: ["c2"]
},
{
  title: "Friday night",
  solution: true,
  text: [
    "On Friday morning, you and Leo wait outside the music room. At half past ten, Priya arrives with her uncle. They are carrying a big box.",
    "'I'm sorry,' Priya says to the headteacher, and her voice is shaking. 'When I <g>polish</g>ed Old Bertha for the photos, I saw the <g>crack</g>. If you rang it at the concert, it could break into pieces. I wanted to fix it before anyone noticed. I used the council card and took the key from the desk. It was wrong. I should have asked first.'",
    "Her uncle opens the box. Old Bertha is inside, and she shines like gold. The crack is gone.",
    "The headteacher is quiet for a moment. Then she smiles. 'Taking things without permission is wrong, Priya. Next time, you tell us. But you saved our bell.'",
    "That evening the hall is full. The headteacher lifts Old Bertha and rings her three times. The sound is clear and beautiful, and the whole school goes quiet.",
    "The next issue of <i>The Riverside Voice</i> has a big headline: <b>THE MYSTERY OF THE SILENT BELL — SOLVED BY OUR REPORTERS.</b>",
    "Well done, detective. See you in the next case."
  ]
}
];
