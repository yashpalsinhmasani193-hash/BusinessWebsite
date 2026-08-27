/* =====================================================
   BUSINESS WEBSITE JAVASCRIPT
===================================================== */


/* ================= MOBILE MENU ================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        if (navMenu.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }

    });

}


/* ================= CLOSE MOBILE MENU ================= */

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }

    });

});


/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const businessNumber = "917984320422";

        if (!name || !email || !message) {

            if (formMessage) {
                formMessage.textContent =
                    "Please fill in all the fields.";
                formMessage.style.color = "#dc2626";
            }

            return;
        }


        const whatsappMessage =
            "Hello! I am contacting you through your website.\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Message: " + message;


        const whatsappURL =
            "https://wa.me/" +
            businessNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);


        if (formMessage) {

            formMessage.textContent =
                "Opening WhatsApp...";

            formMessage.style.color = "#16a34a";

        }


        window.open(whatsappURL, "_blank");


        contactForm.reset();

    });

}


/* ================= CURRENT YEAR ================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ================= SCROLL TO TOP ================= */

const scrollTopButton = document.getElementById("scrollTop");

window.addEventListener("scroll", function () {

    if (!scrollTopButton) return;

    if (window.scrollY > 500) {

        scrollTopButton.classList.add("show");

    } else {

        scrollTopButton.classList.remove("show");

    }

});


if (scrollTopButton) {

    scrollTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* ================= ACTIVE NAVIGATION ================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* ================= CONSOLE MESSAGE ================= */

console.log(
    "MyBusiness website loaded successfully 🚀"
);
