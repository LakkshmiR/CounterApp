let minus = document.getElementById("minus");
let reset = document.getElementById("reset");
let plus = document.getElementById("plus");
let score = document.getElementById("score");

let score_counter = 0;
let minusClick = (e) => {
  score_counter -= 1;
  score.innerHTML = score_counter; //setting the score with the text score_counter
};
reset.addEventListener("click", (e) => {
  score_counter = 0;
  score.innerHTML = score_counter;
});
plus.addEventListener("click", (e) => {
  score_counter += 1;
  score.innerHTML = score_counter;
});
