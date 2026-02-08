function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute("data-theme");
    const icon = document.querySelector(".theme-switch i");
    if (currentTheme === "dark") {
        body.setAttribute("data-theme", "light");
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    } else {
        body.setAttribute("data-theme", "dark");
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
}

function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

function closeMenu() {
    document.querySelector(".nav-links").classList.remove("active");
}

function filterSelection(category) {
    var items = document.getElementsByClassName("menu-item");
    if (category == "all") category = "";
    for (var i = 0; i < items.length; i++) {
        items[i].classList.remove("show");
        items[i].classList.add("hide");
        if (items[i].className.indexOf(category) > -1) {
            items[i].classList.remove("hide");
            items[i].classList.add("show");
        }
    }
    var btns = document.getElementsByClassName("filter-btn");
    for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
    }
    event.currentTarget.classList.add("active");
}

function openModal(element) {
    document.getElementById("myModal").style.display = "flex";
    document.getElementById("img01").src = element.querySelector('img').src;
}

function closeModal() {
    document.getElementById("myModal").style.display = "none";
}

var mybutton = document.getElementById("scrollTopBtn");
window.onscroll = function () {
    scrollFunction()
};

function scrollFunction() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}