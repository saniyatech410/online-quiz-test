function login(){

const name=document.getElementById("name").value.trim();

const email=document.getElementById("email").value.trim();

if(name===""){

alert("Please enter your name");

return;

}

if(email===""){

alert("Please enter your email");

return;

}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

alert("Please enter a valid email address");

return;

}

localStorage.setItem("studentName",name);

localStorage.setItem("studentEmail",email);

window.location.href="category.html";

}

    