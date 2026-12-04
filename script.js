
// PROJECTS ARRAY
const projects = [
    {
        title: "Personal Bio Website",
        description: "A personal website created using HTML and CSS.",
        technology: "HTML and CSS"
    },
    {
        title: "Bank ATM Simulation",
        description: "A banking application that manages accounts and transactions.",
        technology: "Python and SQLite"
    },
    {
        title: "SecureDB Guard",
        description: "A database security and auditing system.",
        technology: "Oracle and JavaScript"
    },
    {
        title: "Parcel Tracking System",
        description: "A system for tracking parcels and deliveries.",
        technology: "Node.js and Oracle"
    }
];

// DISPLAY PROJECT CARDS
const projectsGrid = document.querySelector("#projectsGrid");

if (projectsGrid) {
    projects.forEach(function(project) {
        const card = document.createElement("article");

        card.classList.add("project-card");

        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p><strong>Technology:</strong> ${project.technology}</p>
        `;

        projectsGrid.appendChild(card);
    });
}

// CONTACT FORM
const form = document.querySelector("#contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name").value;
        const formMessage = document.querySelector("#formMessage");

        formMessage.textContent =
            "Thank you, " + name + "! Your message has been received.";

        form.reset();
    });
}
