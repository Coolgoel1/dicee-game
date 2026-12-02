let n = Math.floor(Math.random() * 6) + 1;
let m = Math.floor(Math.random() * 6) + 1;


document.querySelector(".img1").setAttribute("src", "./images/dice" + n + ".png");
document.querySelector(".img2").setAttribute("src", "./images/dice" + m + ".png");

if (n > m) {
  document.querySelector("h1").innerHTML="Player 1 Wins";
} else if (n < m) {
  document.querySelector("h1").innerHTML="Player 2 Wins!";
} else {
  document.querySelector("h1").innerHTML="Its a Draw!";
}
