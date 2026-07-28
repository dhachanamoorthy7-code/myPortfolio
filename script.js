// const button = document.getElementById("contactBtn");

// button.addEventListener("click", () => {
//     alert("Thank you for visiting my portfolio!");
// });

// const sections = document.querySelectorAll("section");
// const navLinks = document.querySelectorAll("nav ul li a");

// window.addEventListener("scroll", () => {

//     let current = "";

//     sections.forEach(section => {

//         const sectionTop = section.offsetTop - 120;

//         if (pageYOffset >= sectionTop) {
//             current = section.getAttribute("id");
//         }

//     });

//     navLinks.forEach(link => {

//         link.classList.remove("active");

//         if (link.getAttribute("href") === "#" + current) {
//             link.classList.add("active");
//         }

//     });

// });
const links = document.querySelectorAll("nav a");

links.forEach(link => {

link.addEventListener("click", () => {

links.forEach(item => item.classList.remove("active"));

link.classList.add("active");

});

});