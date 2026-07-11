const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const matchMessage = document.getElementById("matchMessage");

document.getElementById("togglePassword").onclick = () => {

password.type =
password.type === "password"
? "text"
: "password";

};

document.getElementById("toggleConfirm").onclick = () => {

confirmPassword.type =
confirmPassword.type === "password"
? "text"
: "password";

};

password.addEventListener("input", () => {

let value = password.value;

let strength = 0;

if(value.length >= 8) strength++;

if(/[A-Z]/.test(value)) strength++;

if(/[0-9]/.test(value)) strength++;

if(/[!@#$%^&*]/.test(value)) strength++;

if(strength==1){

strengthBar.style.width="25%";
strengthBar.style.background="red";
strengthText.innerHTML="Weak Password";

}

else if(strength==2){

strengthBar.style.width="50%";
strengthBar.style.background="orange";
strengthText.innerHTML="Medium Password";

}

else if(strength>=3){

strengthBar.style.width="100%";
strengthBar.style.background="green";
strengthText.innerHTML="Strong Password";

}

});

confirmPassword.addEventListener("keyup",()=>{

if(password.value===confirmPassword.value){

matchMessage.style.color="green";

matchMessage.innerHTML="✔ Password Matched";

}

else{

matchMessage.style.color="red";

matchMessage.innerHTML="✖ Password Not Matched";

}

});

document.getElementById("resetForm").addEventListener("submit",(e)=>{

e.preventDefault();

if(password.value!==confirmPassword.value){

alert("Password does not match");

return;

}

alert("Password Reset Successfully");

});const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const matchMessage = document.getElementById("matchMessage");

document.getElementById("togglePassword").onclick = () => {

password.type =
password.type === "password"
? "text"
: "password";

};

document.getElementById("toggleConfirm").onclick = () => {

confirmPassword.type =
confirmPassword.type === "password"
? "text"
: "password";

};

password.addEventListener("input", () => {

let value = password.value;

let strength = 0;

if(value.length >= 8) strength++;

if(/[A-Z]/.test(value)) strength++;

if(/[0-9]/.test(value)) strength++;

if(/[!@#$%^&*]/.test(value)) strength++;

if(strength==1){

strengthBar.style.width="25%";
strengthBar.style.background="red";
strengthText.innerHTML="Weak Password";

}

else if(strength==2){

strengthBar.style.width="50%";
strengthBar.style.background="orange";
strengthText.innerHTML="Medium Password";

}

else if(strength>=3){

strengthBar.style.width="100%";
strengthBar.style.background="green";
strengthText.innerHTML="Strong Password";

}

});

confirmPassword.addEventListener("keyup",()=>{

if(password.value===confirmPassword.value){

matchMessage.style.color="green";

matchMessage.innerHTML="✔ Password Matched";

}

else{

matchMessage.style.color="red";

matchMessage.innerHTML="✖ Password Not Matched";

}

});

document.getElementById("resetForm").addEventListener("submit",(e)=>{

e.preventDefault();

if(password.value!==confirmPassword.value){

alert("Password does not match");

return;

}

alert("Password Reset Successfully");

});