const resumeData = {
    profileImage: "300.jpeg",

    personal: {
        fullName: "Xavier Lance Timbol",
        jobTitle: "Full Stack Developer",
        phoneNumber: "+63 123-4567-890",
        emailAddress: "xav@gmail.com",
        addressLocation: "Laug, Mexico, Pampanga",
        birthDate: "January 02, 2005",
        aboutMe: "Tao Lang."
    },

    education: [
        "Laug Elementary School (2011-2017)",
        "San Carlos San Luis National Highschool (2017-2023)",
        "BS Information Technology (2023-2027)"
    ],

    skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "PHP", level: 70 },
        { name: "MySQL", level: 75 }
    ],

    projects: [
        "Smart Flood Monitoring System",
        "Human Following Robot",
    ],

    certifications: [
        "Dean Lister",
    ],

    familyBackground: {
        Father: "Papa ko",
        Mother: "Mama ko"
    },

    residentialDetails: {
        City: "Laug, Mexico, Pampanga"
    },

    references: [
        "Ms. Jolina Tumabiao - Subject Adviser"
    ],
};

const container = document.getElementById("container");

const leftPanel = document.createElement("div");
leftPanel.classList.add("left");

const rightPanel = document.createElement("div");
rightPanel.classList.add("right");

const profileImgEl = document.createElement("img");
profileImgEl.src = resumeData.profileImage;
profileImgEl.classList.add("profile-img");
leftPanel.appendChild(profileImgEl);

const fullNameEl = document.createElement("div");
fullNameEl.classList.add("name");
fullNameEl.textContent = resumeData.personal.fullName;
leftPanel.appendChild(fullNameEl);

const jobTitleEl = document.createElement("div");
jobTitleEl.classList.add("title");
jobTitleEl.textContent = resumeData.personal.jobTitle;
leftPanel.appendChild(jobTitleEl);

function createLeftSection(title, contentArray) {
    const titleEl = document.createElement("div");
    titleEl.classList.add("section-title");
    titleEl.textContent = title;
    leftPanel.appendChild(titleEl);

    contentArray.forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        leftPanel.appendChild(p);
    });
}

createLeftSection("CONTACT", [
    resumeData.personal.phoneNumber,
    resumeData.personal.emailAddress,
    resumeData.personal.addressLocation
]);

createLeftSection("PERSONAL INFO", [
    "Birth Date: " + resumeData.personal.birthDate
]);

createLeftSection("ABOUT ME", [
    resumeData.personal.aboutMe
]);

const skillsTitleEl = document.createElement("div");
skillsTitleEl.classList.add("section-title");
skillsTitleEl.textContent = "TECHNICAL SKILLS";
leftPanel.appendChild(skillsTitleEl);

resumeData.skills.forEach(skill => {

    const skillName = document.createElement("p");
    skillName.textContent = skill.name;
    leftPanel.appendChild(skillName);

    const barContainer = document.createElement("div");
    barContainer.style.background = "#ddd";
    barContainer.style.height = "6px";
    barContainer.style.borderRadius = "5px";
    barContainer.style.marginBottom = "10px";

    const bar = document.createElement("div");
    bar.style.width = skill.level + "%";
    bar.style.height = "100%";
    bar.style.background = "#4a6cf7";
    bar.style.borderRadius = "5px";

    barContainer.appendChild(bar);
    leftPanel.appendChild(barContainer);
});

const eduTitle = document.createElement("h3");
eduTitle.textContent = "EDUCATION";
rightPanel.appendChild(eduTitle);

resumeData.education.forEach(item => {
    const p = document.createElement("p");
    p.textContent = item;
    rightPanel.appendChild(p);
});

const projectTitle = document.createElement("h3");
projectTitle.textContent = "PROJECTS";
rightPanel.appendChild(projectTitle);

resumeData.projects.forEach(project => {
    const p = document.createElement("p");
    p.textContent = "• " + project;
    rightPanel.appendChild(p);
});

const certTitle = document.createElement("h3");
certTitle.textContent = "CERTIFICATIONS";
rightPanel.appendChild(certTitle);

resumeData.certifications.forEach(cert => {
    const p = document.createElement("p");
    p.textContent = "• " + cert;
    rightPanel.appendChild(p);
});

const familyTitle = document.createElement("h3");
familyTitle.textContent = "FAMILY BACKGROUND";
rightPanel.appendChild(familyTitle);

for (let key in resumeData.familyBackground) {
    const p = document.createElement("p");
    p.textContent = key + ": " + resumeData.familyBackground[key];
    rightPanel.appendChild(p);
}

const residentialTitle = document.createElement("h3");
residentialTitle.textContent = "RESIDENTIAL DETAILS";
rightPanel.appendChild(residentialTitle);

for (let key in resumeData.residentialDetails) {
    const p = document.createElement("p");
    p.textContent = key + ": " + resumeData.residentialDetails[key];
    rightPanel.appendChild(p);
}

const refTitle = document.createElement("h3");
refTitle.textContent = "REFERENCES";
rightPanel.appendChild(refTitle);

resumeData.references.forEach(ref => {
    const p = document.createElement("p");
    p.textContent = "• " + ref;
    rightPanel.appendChild(p);
});

container.appendChild(leftPanel);
container.appendChild(rightPanel);