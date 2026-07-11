const logredBox = document.querySelector('.logred-box');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');

registerLink.addEventListener('click',() => {
    logredBox.classList.add('active');
});

loginLink.addEventListener('click',() => {
    logredBox.classList.remove('active');
});


