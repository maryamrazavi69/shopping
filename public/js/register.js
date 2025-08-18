import { register } from "./utiles.js";
const register_btn = document.querySelector('#register_btn')

window.addEventListener('load', event => {

    register_btn.addEventListener('click', event => {
        event.preventDefault();
        register();
    })
})

