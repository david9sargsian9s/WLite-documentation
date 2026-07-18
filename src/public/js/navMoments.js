function toggleUserMenu(e) {
    if (e && e.stopPropagation) {
        e.stopPropagation();
    } else if (window.event) {
        window.event.cancelBubble = true;
    }
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.classList.toggle('active');
    }
}

function toggleMobileMenu() {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenuWrapper = document.getElementById('navMenuWrapper');
    const navOverlay = document.getElementById('navOverlay');

    if (burgerBtn && navMenuWrapper && navOverlay) {
        burgerBtn.classList.toggle('active');
        navMenuWrapper.classList.toggle('active');
        navOverlay.classList.toggle('active');
    }
}

function closeMobileMenu() {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenuWrapper = document.getElementById('navMenuWrapper');
    const navOverlay = document.getElementById('navOverlay');

    if (burgerBtn && navMenuWrapper && navOverlay) {
        burgerBtn.classList.remove('active');
        navMenuWrapper.classList.remove('active');
        navOverlay.classList.remove('active');
    }
}

window.addEventListener('click', () => {
    const userMenu = document.getElementById('userMenu');
    if (userMenu && userMenu.classList.contains('active')) {
        userMenu.classList.remove('active');
    }
});

const userPopup = document.querySelector('.user-popup');
if (userPopup) {
    userPopup.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}