(function () {
    var body = document.body;
    var menuTrigger = document.querySelector('#toggle-main-menu-mobile');
    var menuContainer = document.querySelector('#main-menu-mobile');
    if (!menuTrigger || !menuContainer) return;

    menuTrigger.addEventListener('click', function () {
        menuContainer.classList.toggle('open');
        menuTrigger.classList.toggle('is-active');
        body.classList.toggle('lock-scroll');
        var expanded = menuTrigger.getAttribute('aria-expanded') === 'true';
        menuTrigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    });
})();
