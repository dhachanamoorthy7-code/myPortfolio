
// const links = document.querySelectorAll("nav a");

// links.forEach(link => {

//     link.addEventListener("click", () => {

//         links.forEach(item => item.classList.remove("active"));

//         link.classList.add("active");


//     });

// });

document.addEventListener("DOMContentLoaded", function () {
    alert("Welcome to Dhatchanamoorthi's Portfolio");
});

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});


document.getElementById("Pro1").onclick = function () {
    
    window.open("https://worker-sys.vercel.app/", "_blank");
};

document.getElementById("Pro2").onclick = function () {
    window.open("https://your-gym-project.vercel.app/", "_blank");
};

document.getElementById("Pro3").onclick = function () {
    window.open("https://aura-fit-mauve.vercel.app/", "_blank");
};


document.querySelector(".logo").onclick = function () {
    document.querySelector(".logo").style.color = "#00ffff";
};


document.querySelector(".fa-github").onclick = function () {
    window.open("https://github.com/dhachanamoorthy7-code", "_blank");
};


document.querySelector(".fa-linkedin").onclick = function () {
    window.open("https://www.linkedin.com/in/dhatchanamoorthi-c-b8a9122a3/", "_blank");
};