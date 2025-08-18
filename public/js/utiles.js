
import { AddTX, GetTX } from './indexedDB.js'
const showSwal = (title, icon, buttons, callbacks) => {
    swal({
        title,
        icon,
        buttons
    }).then((result) => callbacks(result))
};

const generateAccessToken = () => {
    const array = new Uint8Array(32);
    window.crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

const saveIntoLocalStorage = (key, value) => {
    return localStorage.setItem(key, JSON.stringify(value))
}

const getFromLocalStorage = (key) => {
    return JSON.stringify(localStorage.getItem(key))
}

const removeIntoLocalStorage = (key) => {
    return localStorage.removeItem(key)
}

const getToken = () => {
    const userInfos = JSON.parse(localStorage.getItem("user"));
    return userInfos ? userInfos.token : null;
}

const isLogin = () => {
    const userInfos = localStorage.getItem('user');
    return userInfos ? true : false;
}

const login = async() => {
    const identifierInput = document.querySelector('#identifier');
    const passwordInput = document.querySelector('#password');

    const userInfos = {
        identifier: identifierInput.value.trim(),
        password: passwordInput.value.trim(),
    }

    //Sending user information to the backend and getting the result of whether they are registered on our site or not using the fetch method.
    let users =  await GetTX('users');
    let resultSearchLogin = await SearchItamArray(identifierInput.value.trim(),passwordInput.value.trim(),users)

    if (resultSearchLogin) {
        showSwal("با موفقیت وارد شود", "success", "ورود به پنل", () => { location.href = "index.html" });
        saveIntoLocalStorage('user', { token: resultSearchLogin.accessToken })
    } else {
        showSwal("کاربری با این اطلاعات یافت نشد", "error", "تصحیح اطلاعات", () => { });
    }


}

const register = async () => {
    const nameInput = document.querySelector("#name");
    const usernameInput = document.querySelector("#username");
    const emailInput = document.querySelector("#email");
    const phoneInput = document.querySelector("#phone");
    const passwordInput = document.querySelector("#password");

    const newUser = {
        id: Number(Math.floor(Math.random() * 9999)), // تضمین عددی بودن
        name: nameInput.value.trim(),
        username: usernameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        password: passwordInput.value.trim(),
        accessToken: generateAccessToken(),
    };


    //Sending user information to the backend and storing it on the server using the fetch method.

    let saveIndexedDB = await AddTX('users', newUser)
    if (saveIndexedDB) {
        showSwal("ثیت نام با موفقیت انجام شد", "success", "ورود به پنل", (res) => {
            location.href = "index.html"
        })
        saveIntoLocalStorage('user', { token: newUser.accessToken })
    }


};


const getUserInfo = async () => {

    const token = await getToken();
    const users = await GetTX('users');
    const userInfo = await users.find(user => user.accessToken === token);
    return userInfo || null; // اگر کاربری پیدا نشد null برگردانید

};

const SearchItamArray = (username_email ,password, array) => {
    let ItemArray = array.find(function (item) {
        return (item.username === username_email && item.password === password) || (item.email === username_email && item.password === password)

    })
    return ItemArray
}

export { isLogin, login, register, getFromLocalStorage, getToken, getUserInfo, saveIntoLocalStorage , removeIntoLocalStorage,showSwal }