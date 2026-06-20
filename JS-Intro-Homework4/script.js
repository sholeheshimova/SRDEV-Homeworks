// Weight Info Game

let userWeight = +prompt("Pls enter your weight:");
let userHeight = +prompt("Pls enter your height (meter):");

let formula = userWeight / userHeight ** 2;

if (formula < 18.5) {
  alert("You are underweight. Take care of yourself and try to eat nutritious meals.");
} else if (formula < 25 && formula >= 18.5) {
  alert("You are healthy.  Keep shining and stay healthy! ");
} else if (formula < 30 && formula >= 25) {
  alert("You are overweight. Small healthy changes can make a big difference.");
} else if (formula >= 30) {
  alert("You are obese. Every healthy step counts. Start with small changes and be kind to yourself");
}
