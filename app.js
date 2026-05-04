'use strict';

const switcher = document.querySelector('.btn');

switcher.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark-theme');

    document.body.classList.toggle('light-theme', !isDark);

    this.textContent = isDark ? "Light" : "Dark";

    console.log('Dark mode:', isDark);
});