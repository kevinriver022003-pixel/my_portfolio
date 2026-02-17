// Smooth scroll for sidebar links
document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Highlight active section in sidebar
window.addEventListener("scroll", () => {
    let sections = document.querySelectorAll("section");
    let scrollPos = window.scrollY + 100;

    sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
            document.querySelectorAll(".sidebar a").forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + sec.id) {
                    link.classList.add("active");
                }
            });
        }
    });
});


const toggleBtn = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});


window.addEventListener("scroll", () => {
    let sections = document.querySelectorAll("section");
    let scrollPos = window.scrollY + 100;

    sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
            document.querySelectorAll(".sidebar a").forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + sec.id) {
                    link.classList.add("active");
                }
            });
        }
    });
});


window.onload = function() {
    const header = document.querySelector("header h2");
    const hours = new Date().getHours();
    let greeting = "Welcome";

    if (hours < 12) greeting = "Good Morning 🌅";
    else if (hours < 18) greeting = "Good Afternoon ☀️";
    else greeting = "Good Evening 🌙";

    header.innerText = `${greeting},Welcome to My Portfolio`;
};


document.querySelectorAll("#projects article").forEach(project => {
    project.addEventListener("mouseenter", () => {
        project.style.backgroundColor = "#f0f8ff";
    });
    project.addEventListener("mouseleave", () => {
        project.style.backgroundColor = "white";
    });
});