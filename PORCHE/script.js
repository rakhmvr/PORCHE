const navlist = document.querySelector('.nav__list');
    navBtn = document.querySelector('.nav__menu-btn');

    navBtn.addEventListener('click', () => {
        navlist.classList.toggle('active');
    });
