/* =========================================
   PORTFÓLIO - FRANCISCO PICCIRILLO
   SCRIPT PROFISSIONAL
========================================= */

/* =========================================
   SCROLL HEADER
========================================= */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("header-scroll");

    } else {

        header.classList.remove("header-scroll");

    }

});

/* =========================================
   ANIMAÇÃO SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
`
.hero-text,
.hero-card,
.project-card,
.about-text,
.skill,
.social,
.section-title
`
);

const revealOnScroll = () => {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop =
        element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(elementTop < windowHeight - revealPoint){

            element.classList.add("active-reveal");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* =========================================
   SCROLL SUAVE MENU
========================================= */

const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const targetId =
        this.getAttribute('href');

        const targetSection =
        document.querySelector(targetId);

        targetSection.scrollIntoView({

            behavior:'smooth',
            block:'start'

        });

    });

});

/* =========================================
   ATIVAR MENU CONFORME SCROLL
========================================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.clientHeight;

        if(scrollY >= sectionTop - 300){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-menu");

        if(link.getAttribute("href")
        === `#${current}`){

            link.classList.add("active-menu");

        }

    });

});

/* =========================================
   EFEITO PARALLAX SUAVE HERO
========================================= */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    let offset = window.scrollY;

    hero.style.backgroundPositionY =
    offset * 0.4 + "px";

});

/* =========================================
   HOVER 3D NOS CARDS
========================================= */

const cards =
document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const centerX =
        rect.width / 2;

        const centerY =
        rect.height / 2;

        const rotateX =
        ((y - centerY) / 18);

        const rotateY =
        ((centerX - x) / 18);

        card.style.transform =
        `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        `
        perspective(1000px)
        rotateX(0)
        rotateY(0)
        translateY(0)
        `;

    });

});


/* =========================================
   BOTÃO VOLTAR AO TOPO
========================================= */

const backToTop =
document.createElement("button");

backToTop.innerHTML = "↑";

document.body.appendChild(backToTop);

backToTop.classList.add("back-to-top");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        backToTop.classList.add("show-top");

    } else {

        backToTop.classList.remove("show-top");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/* =========================================
   LOADING PAGE
========================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/* =========================================
   PERFORMANCE
========================================= */

console.log(
`
=====================================
PORTFÓLIO DATA ANALYTICS
Francisco Piccirillo
=====================================
`
);