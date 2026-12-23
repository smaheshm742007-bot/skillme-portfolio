
// STEP 1: Hamburger Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// STEP 2: Project Details

const projects = [
    {
        title: "Study Planner",
        description: "A project to organize and manage daily study tasks.",
        image: "image/study planner.jpg",
        category: "javascript"
    },

    {
        title: "Portfolio Website",
        description: "A personal website to showcase my skills and projects.",
        image: "image/portfolio(1).jpg",
        category: "html"
    },

    {
        title: "Student Management",
        description: "A project to manage student information.",
        image: "image/student project(2).jpg",
        category: "css"
    }
];


// STEP 3: Display Project Cards

const projectContainer = document.getElementById("project-container");

function displayProjects(projectList) {

    projectContainer.innerHTML = "";

    projectList.forEach(function (project) {

        projectContainer.innerHTML += `
            <div class="project-card">

                <img src="${project.image}" alt="${project.title}">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a href="#">View Project</a>

            </div>
        `;

    });

}


// Display All Projects Initially

displayProjects(projects);
// STEP 4: Project Category Filter

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.category;

        const filteredProjects = projects.filter(function (project) {

            return selectedCategory === "all" ||
                   project.category === selectedCategory;

        });

        displayProjects(filteredProjects);

        // Active Button Design
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});
