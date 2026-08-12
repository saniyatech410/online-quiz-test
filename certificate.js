const name = localStorage.getItem("studentName");
const category = localStorage.getItem("category");
const score = Number(localStorage.getItem("score"));
const total = Number(localStorage.getItem("total"));
const percentage = Number(localStorage.getItem("percentage"));

document.getElementById("studentName").innerText = name;
document.getElementById("category").innerText = "Category : " + category;
document.getElementById("score").innerText = "Score : " + score + " / " + total;
document.getElementById("percentage").innerText = "Percentage : " + percentage + "%";

let grade = "";

if (percentage >= 90)
    grade = "Grade : A+";
else if (percentage >= 80)
    grade = "Grade : A";
else if (percentage >= 70)
    grade = "Grade : B";
else if (percentage >= 60)
    grade = "Grade : C";
else
    grade = "Grade : D";

document.getElementById("grade").innerText = grade;

const today = new Date();

document.getElementById("date").innerText =
"Date : " + today.toLocaleDateString();