const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const loginClose = document.getElementById("loginClose");

const registerModal = document.getElementById("registerModal");
const registerClose = document.getElementById("registerClose");
const registerLink = document.getElementById("registerLink");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const locationFilter = document.getElementById("locationFilter");
const jobTypeFilter = document.getElementById("jobTypeFilter");
const workModeFilter = document.getElementById("workModeFilter");

const jobContainer = document.getElementById("jobContainer");

const postJobForm = document.getElementById("postJobForm");
const postJobMessage = document.getElementById("postJobMessage");

const applicationSearch =document.getElementById("applicationSearch");
const applicationFilter =document.getElementById("applicationFilter");
const applicationContainer = document.getElementById("applicationContainer");
const totalApplications =document.getElementById("totalApplications");
const appliedCount =document.getElementById("appliedCount");
const interviewCount =document.getElementById("interviewCount");
const selectedCount =document.getElementById("selectedCount");
const rejectedCount =document.getElementById("rejectedCount");

let loginRole = "jobseeker";
let registerRole = "jobseeker";

let users =
    JSON.parse(
        localStorage.getItem("jobConnectUsers")
    ) || [];

let jobs =
    JSON.parse(
        localStorage.getItem("jobConnectJobs")
    ) || [];

let applications =
    JSON.parse(
        localStorage.getItem("jobConnectApplications")
    ) || [];

if (jobs.length === 0) {

    jobs = [

        {
            id: 1,
            title: "Frontend Developer",
            company: "Tech Solutions",
            role: "Frontend Developer",
            location: "Hyderabad",
            type: "Full-time",
            mode: "Hybrid",
            experience: "0-2 years",
            salary: "₹4 - ₹6 LPA",
            date: "15/08/2026",
            deadline: "30/08/2026",
            skills: "HTML, CSS, JavaScript",
            description:
                "Build responsive and interactive web applications using HTML, CSS and JavaScript.",
            status: "Open",
            postedBy: "Admin"
        },

        {
            id: 2,
            title: "Java Developer",
            company: "Software Technologies",
            role: "Java Developer",
            location: "Bengaluru",
            type: "Full-time",
            mode: "On-site",
            experience: "1-3 years",
            salary: "₹5 - ₹8 LPA",
            date: "14/08/2026",
            deadline: "28/08/2026",
            skills: "Java, Spring Boot, SQL",
            description:
                "Develop backend applications using Java, Spring Boot and SQL.",
            status: "Open",
            postedBy: "Admin"
        },

        {
            id: 3,
            title: "Full Stack Developer Intern",
            company: "Digital Solutions",
            role: "Full Stack Developer",
            location: "Hyderabad",
            type: "Internship",
            mode: "Remote",
            experience: "Fresher",
            salary: "₹15,000/month",
            date: "13/08/2026",
            deadline: "25/08/2026",
            skills: "HTML, CSS, JavaScript, React, Node.js",
            description:
                "Work with frontend and backend technologies to build complete web applications.",
            status: "Open",
            postedBy: "Admin"
        }

    ];

    localStorage.setItem(
        "jobConnectJobs",
        JSON.stringify(jobs)
    );
}

function displayJobs(jobList = jobs) {

    jobContainer.innerHTML = "";

    if (jobList.length === 0) {

        jobContainer.innerHTML = `
            <div class="no-jobs">
                <h3>No jobs found</h3>
                <p>Try another search or filter.</p>
            </div>
        `;

        return;
    }

    jobList.forEach(job => {

        const card =
            document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `

            <h3>${job.title}</h3>

            <p class="company">
                🏢 ${job.company}
            </p>

            <p>
                👔 Role: ${job.role || job.title}
            </p>

            <p>
                📍 ${job.location}
            </p>

            <p>
                💼 ${job.type}
            </p>

            <p>
                🏢 ${job.mode}
            </p>

            <p>
                💰 ${job.salary}
            </p>

            <p>
                📅 Posted: ${job.date}
            </p>

            <p>
                ⏳ Deadline: ${job.deadline || "Not specified"}
            </p>

            <p>
                🎯 Experience:
                ${job.experience || "Not specified"}
            </p>

            <p class="job-description">
                ${job.description}
            </p>

            <p>
                <strong>Skills:</strong>
                ${job.skills || "Not specified"}
            </p>

            <button
                class="apply-btn"
                onclick="applyForJob(${job.id})">
                Apply Now
            </button>

        `;

        jobContainer.appendChild(card);

    });

}

function filterJobs() {

    const keyword = searchInput.value.trim().toLowerCase();

    const location = locationFilter.value;

    const type = jobTypeFilter.value;

    const mode =workModeFilter.value;

    const filteredJobs =
        jobs.filter(job => {

            const matchesSearch =
                keyword === "" ||

                job.title
                    .toLowerCase()
                    .includes(keyword) ||

                job.company
                    .toLowerCase()
                    .includes(keyword) ||

                job.location
                    .toLowerCase()
                    .includes(keyword) ||

                job.role
                    .toLowerCase()
                    .includes(keyword) ||

                job.skills
                    .toLowerCase()
                    .includes(keyword);

            const matchesLocation = location === "" ||job.location === location;

            const matchesType =type === "" || job.type === type;

            const matchesMode = mode === "" || job.mode === mode;

            return (
                matchesSearch &&
                matchesLocation &&
                matchesType &&
                matchesMode
            );
        });
    displayJobs(filteredJobs);
}
searchBtn.addEventListener(
    "click",
    filterJobs
);
searchInput.addEventListener(
    "input",
    filterJobs
);
locationFilter.addEventListener(
    "change",
    filterJobs
);
jobTypeFilter.addEventListener(
    "change",
    filterJobs
);
workModeFilter.addEventListener(
    "change",
    filterJobs
);
loginBtn.addEventListener(
    "click",
    event => {
        event.preventDefault();
        loginModal.classList.add("active");
    }
);
loginClose.addEventListener(
    "click",
    () => {
        loginModal.classList.remove("active");
    }
);
loginModal.addEventListener(
    "click",
    event => {
        if (event.target === loginModal) {
            loginModal.classList.remove("active");
        }
    }
);
registerLink.addEventListener(
    "click",
    event => {
        event.preventDefault();
        loginModal.classList.remove("active");
        registerModal.classList.add("active");
    }
);
registerClose.addEventListener(
    "click",
    () => {
        registerModal.classList.remove("active");
    }
);
registerModal.addEventListener(
    "click",
    event => {
        if (event.target === registerModal) {
            registerModal.classList.remove("active");
        }
    }
);
document.querySelectorAll(".role-btn").forEach(button => {
        button.addEventListener("click",() => {

document.querySelectorAll(".role-btn").forEach(btn =>
                        btn.classList.remove("active")
                    );
                button.classList.add("active");
                loginRole =button.dataset.role;
            }
        );
    });
document.querySelectorAll(".register-role").forEach(button => {
        button.addEventListener( "click", () => {

 document.querySelectorAll(".register-role").forEach(btn =>
                        btn.classList.remove("active")
                    );
               button.classList.add("active");
                registerRole =button.dataset.role;
            }
        );
    });
registerForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const name =
            registerName.value.trim();

        const email =
            registerEmail.value
                .trim()
                .toLowerCase();

        const password =
            registerPassword.value.trim();

        if (password.length < 6) {

            showMessage(
                registerMessage,
                "Password must contain at least 6 characters.",
                "error"
            );

            return;

        }

        const exists =
            users.find(
                user =>
                    user.email === email &&
                    user.role === registerRole
            );

        if (exists) {

            showMessage(
                registerMessage,
                "Account already exists.",
                "error"
            );

            return;

        }

        const newUser = {

            id: Date.now(),

            name: name,

            email: email,

            password: password,

            role: registerRole

        };

        users.push(newUser);

        localStorage.setItem(
            "jobConnectUsers",
            JSON.stringify(users)
        );

        showMessage(
            registerMessage,
            "Registration successful!",
            "success"
        );

        setTimeout(() => {

            registerModal.classList.remove(
                "active"
            );

            loginModal.classList.add(
                "active"
            );

            loginEmail.value = email;

            loginRole = registerRole;

        }, 1000);

    }
);

loginForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const email =
            loginEmail.value
                .trim()
                .toLowerCase();

        const password =
            loginPassword.value.trim();

        const user =
            users.find(
                item =>
                    item.email === email &&
                    item.password === password &&
                    item.role === loginRole
            );

        if (!user) {

            showMessage(
                loginMessage,
                "Invalid email, password or account type.",
                "error"
            );

            return;

        }

        localStorage.setItem(
            "jobConnectCurrentUser",
            JSON.stringify(user)
        );

        showMessage(
            loginMessage,
            "Login successful!",
            "success"
        );

        setTimeout(() => {

            loginModal.classList.remove(
                "active"
            );

            updateLoggedInUser(user);

            renderApplications();

            updateStatistics();

            if (user.role === "jobseeker") {

                document
                    .getElementById("tracker")
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }

        }, 700);

    }
);

function showMessage(
    element,
    message,
    type
) {

    element.textContent = message;

    element.style.color =
        type === "success"
            ? "#86efac"
            : "#fca5a5";

}

function updateLoggedInUser(user) {

    loginBtn.textContent =
        user.role === "employer"
            ? "Employer"
            : "Job Seeker";

}

function applyForJob(jobId) {

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "jobConnectCurrentUser"
            )
        );

    if (!currentUser) {

        alert( "Please login as a Job Seeker to apply for jobs.");

        loginModal.classList.add("active");

        return;

    }

    if (currentUser.role !== "jobseeker") {

        alert("Only Job Seekers can apply for jobs.");
        return;
    }

    const job =jobs.find(item => item.id === jobId);

    if (!job) return;

    const alreadyApplied =applications.find(application =>
                application.jobId === jobId &&
                application.userId === currentUser.id
        );

    if (alreadyApplied) {

        alert(
            "You have already applied for this job."
        );

        return;

    }

    const newApplication = {

        id: Date.now(),

        userId: currentUser.id,

        jobId: job.id,

        company: job.company,

        jobTitle: job.title,

        appliedDate:new Date()
                .toISOString()
                .split("T")[0],

        status: "Applied",

        location: job.location,

        jobType: job.type,

        salary: job.salary,

        notes: "Applied through JobConnect"

    };

    applications.push(newApplication);

    saveApplications();

    alert(`Application submitted successfully for ${job.title}!`);

    renderApplications();

    updateStatistics();

}

function saveApplications() {

    localStorage.setItem(
        "jobConnectApplications",
        JSON.stringify(applications)
    );

}

function renderApplications() {

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "jobConnectCurrentUser"
            )
        );

    applicationContainer.innerHTML = "";

    if (!currentUser ||
        currentUser.role !== "jobseeker") {

        applicationContainer.innerHTML = `
            <div class="no-applications">
                <h3>🔐 Login as Job Seeker</h3>
                <p>
                    Login to manage your job applications.
                </p>
            </div>
        `;

        return;

    }

    const keyword =applicationSearch.value
            .trim()
            .toLowerCase();

    const status =applicationFilter.value;

    const userApplications =
        applications.filter(
            application =>application.userId === currentUser.id
        );

    const filtered =userApplications.filter(
            application => {

                const matchesSearch =keyword === "" ||

                    application.company
                        .toLowerCase()
                        .includes(keyword) ||

                    application.jobTitle
                        .toLowerCase()
                        .includes(keyword);

                const matchesStatus =status === "" ||application.status === status;

                return (
                    matchesSearch &&
                    matchesStatus
                );

            }
        );

    if (filtered.length === 0) {

        applicationContainer.innerHTML = `
            <div class="no-applications">
                <h3>📭 No Applications Yet</h3>
                <p>
                    Apply for jobs to see your applications here.
                </p>
            </div>
        `;

        return;

    }

    filtered.forEach(application => {

        const card =document.createElement("div");

        card.className ="application-card";

        card.innerHTML = `

            <div class="application-header">

                <div>

                    <h3>
                        ${application.jobTitle}
                    </h3>

                    <p>
                        🏢 ${application.company}
                    </p>

                </div>

                <span class="status-badge ${application.status.toLowerCase()}">
                    ${application.status}
                </span>

            </div>

            <div class="application-details">

                <p>
                    📅 Applied:${formatDate(application.appliedDate)}
                </p>

                <p>
                    📍 Location:${application.location || "Not specified"}
                </p>

                <p>
                    💼 Job Type:${application.jobType || "Not specified"}
                </p>
                <p>
                    💰 Salary:${application.salary || "Not specified"}
                </p>

            </div>
            ${
                application.notes
                    ? `
                    <p class="application-notes">
                        📝 ${application.notes}
                    </p>
                    `: ""
            }
            <div class="application-actions">
                <button
                    class="delete-application"
                    onclick="deleteApplication(${application.id})">
                    🗑️ Delete
                </button>
            </div>
        `;
        applicationContainer.appendChild(card);
    });
}

function deleteApplication(id) {

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "jobConnectCurrentUser"
            )
        );

    if (!currentUser) return;

    const confirmDelete =confirm("Are you sure you want to delete this application?");

    if (!confirmDelete) return;

    applications =applications.filter( application =>
                !(
                    application.id === id &&
                    application.userId === currentUser.id
                )
        );

    saveApplications();

    renderApplications();

    updateStatistics();

}

applicationSearch.addEventListener( "input", renderApplications
);

applicationFilter.addEventListener("change", renderApplications);

function updateStatistics() {

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "jobConnectCurrentUser"
            )
        );

    if (!currentUser || currentUser.role !== "jobseeker") {

        totalApplications.textContent = "0";
        appliedCount.textContent = "0";
        interviewCount.textContent = "0";
        selectedCount.textContent = "0";
        rejectedCount.textContent = "0";

        return;

    }

    const userApplications =applications.filter(application => application.userId === currentUser.id);

    totalApplications.textContent = userApplications.length;

    appliedCount.textContent = userApplications.filter( application => application.status === "Applied").length;

    interviewCount.textContent =userApplications.filter( application =>application.status === "Interview").length;
    selectedCount.textContent = userApplications.filter(application =>application.status === "Selected").length;

    rejectedCount.textContent =
        userApplications.filter(
            application =>
                application.status === "Rejected"
        ).length;

}

postJobForm.addEventListener("submit",event => {
      event.preventDefault();

        const currentUser =
            JSON.parse(
                localStorage.getItem(
                    "jobConnectCurrentUser"
                )
            );

        if (!currentUser) {
            alert(
                "Please login as an Employer to post a job."
            );

            loginModal.classList.add(
                "active"
            );
            return;
        }

        if (currentUser.role !== "employer") {
            alert(
                "Only Employers can post jobs."
            );
            return;
        }

        const newJob = {
            id: Date.now(),

            title:document
                    .getElementById("jobTitle")
                    .value
                    .trim(),

            company:fdocument
                    .getElementById("companyName")
                    .value
                    .trim(),

            role:document
                    .getElementById("jobRole")
                    .value
                    .trim(),

            location:document
                    .getElementById("jobLocation")
                    .value
                    .trim(),

            type:document
                    .getElementById("jobType")
                    .value,

            mode:document
                    .getElementById("workMode")
                    .value,

            experience:document
                    .getElementById("experience")
                    .value
                    .trim(),

            salary:document
                    .getElementById("salary")
                    .value
                    .trim(),

            date:document
                    .getElementById("postedDate")
                    .value,

            deadline:document
                    .getElementById("deadline")
                    .value,

            skills:document
                    .getElementById("skills")
                    .value
                    .trim(),

            description:document
                    .getElementById("jobDescription")
                    .value
                    .trim(),

            status:document
                    .getElementById("applicationStatus")
                    .value,

            postedBy:currentUser.id,

            employerName:document
                    .getElementById("employerName")
                    .value
                    .trim()

        };

        jobs.push(newJob);

        localStorage.setItem(
            "jobConnectJobs",
            JSON.stringify(jobs)
        );

        displayJobs(jobs);

        postJobForm.reset();

        postJobMessage.textContent ="Job posted successfully!";

        postJobMessage.style.color ="#86efac";

        setTimeout(() => {

            postJobMessage.textContent = "";

        }, 3000);

    }
);

function formatDate(date) {

    if (!date) return "Not specified";
    const parts =date.split("-");
    if (parts.length !== 3) {
        return date;
    }
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

const currentUser =
    JSON.parse(
        localStorage.getItem(
            "jobConnectCurrentUser"
        )
    );

if (currentUser) {
    updateLoggedInUser(
        currentUser
    );

}

renderApplications();

updateStatistics();

displayJobs();