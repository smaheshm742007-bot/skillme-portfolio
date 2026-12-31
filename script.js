
// STEP 1: Hamburger Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}


// STEP 2: Project Details

const projects = [

    {
        title: "Study Planner",
        description: "A web application to organize and manage daily study tasks using PostgreSQL.",
        image: "image/study planner.jpg",
        category: "javascript",
        link: "https://github.com/smaheshm742007-bot/study-planner"
    },

    {
        title: "Calculator App",
        description: "A simple calculator built using HTML, CSS and JavaScript.",
        image: "image/calculator.png",
        category: "javascript",
        link: "https://smaheshm742007-bot.github.io/calculator-app/"
    },

    {
        title: "Quiz Application",
        description: "An interactive quiz application with questions, scores and results.",
        image: "image/quiz.png",
        category: "javascript",
        link: "https://smaheshm742007-bot.github.io/quiz-app/"
    },

    {
        title: "Expense Tracker",
        description: "An application to track income, expenses and balance.",
        image: "image/expense.png",
        category: "javascript",
        link: "https://smaheshm742007-bot.github.io/expense-tracker/"
    },

    {
        title: "Student Management System",
        description: "A web application to add, view, edit, delete, search and manage student records.",
        image: "image/student-management.png",
        category: "javascript",
        link: "https://smaheshm742007-bot.github.io/student-management-system/"
    }

];


// STEP 3: Display Project Cards

const projectContainer = document.getElementById("project-container");

function displayProjects(projectList) {

    if (!projectContainer) return;

    projectContainer.innerHTML = "";

    if (projectList.length === 0) {
        projectContainer.innerHTML = "<p>No projects found.</p>";
        return;
    }

    projectList.forEach(function (project) {

        projectContainer.innerHTML += `
            <div class="project-card">

                <img src="${project.image}" alt="${project.title}">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a href="${project.link}"
                   target="_blank"
                   rel="noopener noreferrer">
                    View Project
                </a>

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

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// STEP 5: Fetch GitHub Repositories

const repoContainer = document.getElementById("repo-container");

if (repoContainer) {

    repoContainer.innerHTML = "<p>Loading repositories...</p>";

    fetch("https://api.github.com/users/smaheshm742007-bot/repos")

        .then(function (response) {

            if (!response.ok) {
                throw new Error("Failed to fetch repositories");
            }

            return response.json();

        })

        .then(function (repositories) {

            repoContainer.innerHTML = "";

            if (repositories.length === 0) {
                repoContainer.innerHTML = "<p>No repositories found.</p>";
                return;
            }

            repositories.slice(0, 10).forEach(function (repo) {

                repoContainer.innerHTML += `
                    <div class="repo-card">

                        <h3>${repo.name}</h3>

                        <p>${repo.description || "No description available"}</p>

                        <p>Language: ${repo.language || "Not specified"}</p>

                        <a href="${repo.html_url}"
                           target="_blank"
                           rel="noopener noreferrer">
                            View Repository
                        </a>

                    </div>
                `;

            });

        })

        .catch(function (error) {

            repoContainer.innerHTML =
                "<p>Unable to load repositories. Please try again.</p>";

            console.log(error);

        });

}


// STEP 6: Dark Mode and Light Mode

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    if (themeToggle) {
        themeToggle.textContent = "☀️ Light Mode";
    }

}

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeToggle.textContent = "☀️ Light Mode";

            localStorage.setItem("theme", "dark");

        } else {

            themeToggle.textContent = "🌙 Dark Mode";

            localStorage.setItem("theme", "light");

        }

    });

}
