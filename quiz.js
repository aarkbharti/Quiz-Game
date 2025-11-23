
// Name: Aark Bharti
// Roll No: 2501350046
// Course; B.Tech CSE (FSD)
// Section-B

var q = [
  {q:"1) What language gives structure to web pages? (one word)", a:"html"},
  {q:"2) What does CSS stand for? (three words)", a:"cascading style sheets"},
  {q:"3) Which method shows text in console? (console.____)", a:"log"},
  {q:"4) Name a UI lib by Facebook (one word)", a:"react"},
  {q:"5) Which runtime runs JS on server? (one word)", a:"node"}
];

var scr = 0;
var total = q.length;

for(var i=0;i<total;i++){
  // ask
  var resp = prompt((i+1)+"/"+total+" - " + q[i].q);
  if(resp === null){
    resp = "";
  }
  // normalize
  var answer = resp.toLowerCase().trim();
  // check
  if(answer === q[i].a){
    scr = scr + 1;
    alert("Correct! Your score: " + scr + "/" + (i+1));
  } else {
    alert("Wrong. Correct answer: " + q[i].a + "\nScore: " + scr + "/" + (i+1));
  }
}

// final
alert("Quiz over! Final score: " + scr + "/" + total);
