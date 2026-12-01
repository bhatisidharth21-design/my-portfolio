

// ===== MOBILE MENU =====

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    menuBtn.setAttribute("aria-expanded", isOpen);

});


// ===== CLOSE MENU ON CLICK =====

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// ===== ACTIVE NAVBAR LINK =====

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let current = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );

    });

});



const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (e) {

    // Page reload aur scroll hone se rokega
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const submitButton = contactForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.innerText = "Sending...";

    try {
        const response = await fetch("https://my-portfolio-tmq0.onrender.com/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                subject,
                message
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Message send failed");
        }

        alert("Message Sent Successfully!");
        contactForm.reset();

    } catch (error) {
        console.error(error);
        alert("Message send nahi hua. Backend check karo.");

    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Send Message <i class="fa-solid fa-arrow-right"></i>';
    }
});
