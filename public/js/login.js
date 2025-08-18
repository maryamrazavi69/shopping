import { login } from "./utiles.js";

const loginBtn = document.querySelector('#login-btn');
console.log(loginBtn);

loginBtn.addEventListener('click', event =>{
    event.preventDefault()
    login()
})