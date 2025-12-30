const hederContent = [
  { name: "home", h1: "JAN KOWALSKI", h2: "WEB-DEVELOPER" },
  { name: "projects", h1: "MY PROJECTS", h2: "MADE WITH LOVE" },
  { name: "about", h1: "ABOUT ME", h2: "IT’S A-ME, JAN!" },
  { name: "contact", h1: "CONTACT ME", h2: "SAY HELLO TO ME" },
  {
    name: "messages",
    h1: "MESSAGES",
    h2: "MESSAGE FROM THE INTERESTED PERSON",
  },
];

const contentAboutMe = {
  title: "About me",
  content:
    "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.",
};

const contentMyBackground = {
  title: "My Background",
  content:
    "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.\n\nStet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.\n\nAt vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\n\nAt vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\n\nDuis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla",
};

const contentMyHobbies = {
  title: "My hobbies and interests",
  content:
    "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.\n\nAt vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\n\nLorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\n\nDuis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla",
};

const contentMySkills = {
  title: "My Skills",
  content: [
    { name: "HTML", years: 1 },
    { name: "CSS", years: 2 },
    { name: "JavaScript", years: 3 },
    { name: "Git", years: 4 },
    { name: "Figma", years: 5 },
    { name: "Chrome", years: 1 },
    { name: "VSCode", years: 10 },
    { name: "GitHub", years: 1 },
  ],
};

const constentProjects = [
  { projectTitle: "1 Calculator", technologies: ["HTML"] },
  {
    projectTitle: "2 Non-governmental organization",
    technologies: ["HTML", "CSS"],
  },
  {
    projectTitle: "3 Calculator program",
    technologies: ["Javascript"],
  },
  { projectTitle: "4 Calculator", technologies: ["HTML"] },
  {
    projectTitle: "5 Non-governmental organization",
    technologies: ["HTML", "CSS"],
  },
];

const contentMessages = [
  {
    name: "Karol",
    email: "karol@email.com",
    message:
      "Hello, I've reviewed your impressive portfolio and am interested in discussing a potential collaboration. Please call me at 712-218-123 to talk further.",
  },
  {
    name: "Ernest",
    email: "ernest@email.com",
    message: "Hello, Please call me at 351-152-555 to talk further.",
  },
  {
    name: "Jan",
    email: "jan@email.com",
    message: "Welcome Jan. You created really nice project ",
  },
];

const navElement = document.querySelector(".nav");
const hamburgerElement = document.querySelector(".hamburger");
const hamburgerBars = document.querySelectorAll(".bar");
const navButtons = document.querySelectorAll("[data-nav]");
const defaultButton = document.querySelector('[data-nav="home"]');

const heroContentH1 = document.getElementById("hero-content-h1");
const heroContentH2 = document.getElementById("hero-content-h2");

const mainContainer = document.querySelector(".main-container");
const buttonHome = document.querySelector('[data-nav="home"]');

hamburgerElement.addEventListener("click", function () {
  navElement.classList.toggle("nav-open");
  hamburgerBars.forEach((bar) => {
    bar.classList.toggle("bar-open");
  });
});

function createDiv() {
  return document.createElement("div");
}
function createImg() {
  return document.createElement("img");
}
function createSpan() {
  return document.createElement("span");
}
function createP() {
  return document.createElement("p");
}
function createH3() {
  return document.createElement("h3");
}

function createH4() {
  return document.createElement("h4");
}

function createForm() {
  return document.createElement("form");
}

function createInput() {
  return document.createElement("input");
}

function createLabel() {
  return document.createElement("label");
}

function createUl() {
  return document.createElement("ul");
}

function createLi() {
  return document.createElement("li");
}

function createMyImage() {
  const newImg = createImg();
  newImg.src = "./assets/photo.jpg";
  newImg.alt = "photo of a man";
  newImg.classList.add("my-image");
  return newImg;
}

function createArrowIcon() {
  const arrowDiv = createDiv();
  const arrowImage = createImg();
  arrowImage.src = "./assets/arrow-icon-right.png";
  arrowImage.alt = "arrow icon";
  arrowImage.classList.add("arrow-icon");
  arrowDiv.append(arrowImage);
  arrowDiv.classList.add("arrow-icon-container");
  return arrowDiv;
}

function createPlusIcon() {
  const plusDiv = createDiv();
  const plusImage = createImg();
  plusImage.src = "./assets/plus-icon.png";
  plusImage.alt = "plus icon";
  plusImage.classList.add("plus-icon");
  plusDiv.append(plusImage);
  plusDiv.classList.add("plus-icon-container");
  return plusDiv;
}

function createButtonText(txt) {
  const buttonDiv = createDiv();
  const buttonText = createP();
  buttonText.textContent = txt;
  buttonDiv.append(buttonText);
  buttonDiv.classList.add("button-text");
  return buttonDiv;
}

function createButton() {
  const newButton = document.createElement("button");
  return newButton;
}

function createActionButton() {
  const newActionButton = createButton();
  newActionButton.classList.add("action-button");
  return newActionButton;
}

function createAddProjectButton() {
  const addProjectButton = createActionButton();
  addProjectButton.textContent = "Add project";
  addProjectButton.classList.add("action-button-wide");
  const plusIcon = createPlusIcon();
  addProjectButton.prepend(plusIcon);
  return addProjectButton;
}

function createDotEmpty() {
  const newDotEmpty = createDiv();
  newDotEmpty.classList.add("dot-empty");
  return newDotEmpty;
}
function createDotFull() {
  const newDotFull = createDiv();
  newDotFull.classList.add("dot-full");
  return newDotFull;
}

function createTextParagraph({ title, content }) {
  const newDiv = createDiv();
  const newTitle = createH3();
  const newText = createP();
  newTitle.textContent = title;
  newText.textContent = content;

  newDiv.append(newTitle, newText);
  return newDiv;
}

function createInputDiv(name, placeholder, options = {}) {
  const inputContainer = createDiv();
  inputContainer.classList.add("input-container");

  const inputLabel = createLabel();
  inputLabel.classList.add("input-label");
  inputLabel.htmlFor = name.toLowerCase().split(" ")[0];
  inputLabel.textContent = name;

  const input = createInput();
  input.id = name.toLowerCase().split(" ")[0];
  input.placeholder = placeholder;
  input.type = options.type || "text";
  input.required = false;
  if (options.minLength) input.minLength = options.minLength;
  if (options.pattern) input.pattern = options.pattern;

  input.addEventListener("invalid", function (event) {
    event.preventDefault();
  });

  const errorInput = createSpan();
  errorInput.classList.add("error-input");
  errorInput.style.color = "red";
  errorInput.style.display = "none";

  input.addEventListener("input", function () {
    validateInput(input, errorInput, options);
  });

  inputContainer.append(inputLabel, input, errorInput);
  return inputContainer;
}

function updateHeroContent(nav) {
  const navString = nav;

  if (navString === "projects") {
    heroContentH2.classList.add("h2-projects");
  } else {
    heroContentH2.classList.remove("h2-projects");
  }

  const contentObject = hederContent.find(
    (obj) => obj.name === navString.toLowerCase().trim()
  );

  if (contentObject) {
    heroContentH1.textContent = contentObject.h1;
    heroContentH2.textContent = contentObject.h2;
  }
}

function navigation() {
  const functionNames = {
    home: loadContentHome,
    projects: loadContentProjects,
    about: loadContentAbout,
    contact: loadContentContact,
    messages: loadContentMessages,
  };

  document.addEventListener("click", function (event) {
    const navButton = event.target.closest("[data-nav].nav-btn");
    if (!navButton) return;

    const navValue = navButton.dataset.nav;

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.remove("active-nav-btn");
    });
    document.querySelectorAll(`[data-nav="${navValue}"]`).forEach((btn) => {
      btn.classList.add("active-nav-btn");
    });
    updateHeroContent(navValue);

    const func = functionNames[navValue];

    if (func && typeof func === "function") {
      func();
    }
  });
}

function skill({ name, years }) {
  const skillWrapper = createDiv();
  skillWrapper.classList.add("skill-wrapper");

  const logoWrapper = createDiv();
  logoWrapper.classList.add("logo-wrapper");
  const skillLogo = createImg();
  skillLogo.src = `./assets/${name.toLowerCase()}-symbol.png`;
  skillLogo.classList.add("skill-logo");

  const skillContainer = createDiv();
  skillContainer.classList.add("skill-container");

  const skillName = createSpan();
  skillName.textContent = name;

  const skillExperience = createDiv();
  skillExperience.classList.add("skill-experience");
  for (let i = 0; i < 5; i++) {
    if (i < years) {
      const newDotFull = createDotFull();
      skillExperience.append(newDotFull);
    } else {
      const newDotEmpty = createDotEmpty();
      skillExperience.append(newDotEmpty);
    }
  }
  const skillYears = createSpan();
  skillYears.textContent = years > 1 ? `${years} years` : `${years} year`;
  logoWrapper.append(skillLogo);
  skillContainer.append(skillName, skillExperience, skillYears);
  skillWrapper.append(logoWrapper, skillContainer);

  return skillWrapper;
}

function loadContentHome() {
  const homeContainer = createDiv();
  homeContainer.classList.add("container-home");
  const containerAboutMe = createDiv();
  containerAboutMe.classList.add("container-about-me");
  const imgInHome1 = createMyImage();

  const paragraphAboutMe = createTextParagraph(contentAboutMe);

  const divMySkills = createDiv();
  divMySkills.classList.add("div-my-skills");
  const headerH3InHome2 = createH3();
  headerH3InHome2.textContent = contentMySkills.title;

  const skillWrapper = createDiv();
  skillWrapper.classList.add("skills-wrapper");
  contentMySkills.content.forEach((skillData) => {
    const skillElement = skill(skillData);
    skillWrapper.appendChild(skillElement);
  });

  const carouselWrapper = createDiv();
  carouselWrapper.classList.add("carousel-wrapper");
  const carousel = createDiv();
  carousel.classList.add("carousel");

  let projectsTemp = [...constentProjects];

  function updateCarousel() {
    carousel.innerHTML = "";
    const projectsToShow = projectsTemp.slice(0, 3);
    projectsToShow.forEach((project, index) => {
      carousel.append(showProject(project, index));
    });
  }

  function nextProject() {
    projectsTemp.push(projectsTemp.shift());

    updateCarousel();
  }

  function previousProject() {
    projectsTemp.unshift(projectsTemp.pop());

    updateCarousel();
  }

  if (constentProjects.length > 3) {
    const carouselButtons = createDiv();
    carouselButtons.classList.add("carousel-buttons");
    const buttonPrevious = createButton();
    buttonPrevious.classList.add(
      "previous-button",
      "action-button",
      "action-button-square"
    );
    const buttonNext = createButton();
    buttonNext.classList.add(
      "next-button",
      "action-button",
      "action-button-square"
    );
    carouselButtons.append(buttonPrevious, buttonNext);

    buttonPrevious.addEventListener("click", previousProject);
    buttonNext.addEventListener("click", nextProject);

    carouselWrapper.append(carousel, carouselButtons);
  } else {
    carouselWrapper.append(carousel);
  }
  updateCarousel();

  containerAboutMe.append(paragraphAboutMe);
  divMySkills.append(headerH3InHome2, skillWrapper);
  homeContainer.append(imgInHome1, containerAboutMe, divMySkills);

  mainContainer.replaceChildren(homeContainer, carouselWrapper);
}

function showProject({ projectTitle, technologies }, index) {
  const projectWrapper = createDiv();
  projectWrapper.classList.add("project-wrapper");

  const title = createH4();
  title.textContent = projectTitle;

  const projectUl = createUl();
  projectUl.classList.add("project-ul");
  technologies.forEach((technology) => {
    const technologyLi = createLi();
    technologyLi.classList.add("technology-li");
    technologyLi.textContent = technology;

    projectUl.appendChild(technologyLi);
  });

  const removeBtn = createButton();
  removeBtn.classList.add("remove-btn");
  removeBtn.dataset.index = index;

  projectWrapper.append(title, projectUl, removeBtn);

  return projectWrapper;
}

function openModal() {
  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = "hidden";
  document.body.style.paddingRight = `${scrollbarWidth}px`;

  const overlay = createDiv();
  overlay.classList.add("overlay");

  const modal = createDiv();
  modal.classList.add("modal");

  const closeButton = createButton();
  closeButton.classList.add("close-button");
  const form = createForm();
  form.id = "projectForm";
  form.classList.add("project-form");
  form.noValidate = true;

  const inputContainer = createDiv();
  inputContainer.classList.add("modal-inputs-container");

  const projectTitleOptions = {
    minLength: 3,
    maxLength: 30,
    required: true,
  };
  const technologiesOptions = {
    minLength: 1,
    required: true,
  };

  const inputProjectTitle = createInputDiv(
    "Project title",
    "Project title",
    projectTitleOptions
  );
  inputProjectTitle.classList.add("modal-input-container");

  const inputTechnologies = createInputDiv(
    "Technologies",
    "html,css,javascript",
    technologiesOptions
  );
  inputTechnologies.classList.add("modal-input-container");

  const addProjectButton = createAddProjectButton();
  addProjectButton.type = "submit";
  form.append(inputProjectTitle, inputTechnologies, addProjectButton);
  modal.append(closeButton, form);
  overlay.append(modal);
  document.body.append(overlay);

  closeButton.addEventListener("click", function () {
    closeModal();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const projectTitleInput = document.getElementById("project");
    const technologiesInput = document.getElementById("technologies");

    const projectTitleError =
      projectTitleInput.parentElement.querySelector(".error-input");
    const technologiesError =
      technologiesInput.parentElement.querySelector(".error-input");

    const projectTitleValid = validateInput(
      projectTitleInput,
      projectTitleError,
      projectTitleOptions
    );
    const technologiesValid = validateInput(
      technologiesInput,
      technologiesError,
      technologiesOptions
    );

    const isFormValid = projectTitleValid.isValid && technologiesValid.isValid;

    if (isFormValid) {
      const formData = {
        projectTitle: document.getElementById("project").value,
        technologies: document.getElementById("technologies").value.split(","),
      };
      constentProjects.push(formData);
      this.reset();
    } else {
      if (!projectTitleValid.isValid) projectTitleInput.focus();
    }
  });
}

function closeModal() {
  const overlay = document.getElementsByClassName("overlay")[0];
  if (overlay) {
    overlay.remove();
  }
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
  loadContentProjects();
}

function loadContentProjects() {
  const projectsContainer = createDiv();
  projectsContainer.classList.add("projects-container");
  const addProjectButton = createAddProjectButton();

  const projectsWrapper = createDiv();
  projectsWrapper.classList.add("projects-wrapper");

  if (constentProjects.length !== 0) {
    constentProjects.forEach((project, index) => {
      projectsWrapper.append(showProject(project, index));
    });
  } else {
    const noProjectsMessage = createP();
    noProjectsMessage.textContent = "There are no projects to display";
    projectsWrapper.append(noProjectsMessage);
  }
  projectsWrapper.addEventListener("click", (event) => {
    if (event.target.classList.contains("remove-btn")) {
      const elementIndex = parseInt(event.target.dataset.index);
      constentProjects.splice(elementIndex, 1);
      loadContentProjects();
    }
  });

  projectsContainer.append(addProjectButton, projectsWrapper);
  mainContainer.replaceChildren(projectsContainer);

  addProjectButton.addEventListener("click", (event) => {
    openModal();
  });
}
function loadContentAbout() {
  const aboutContainer = createDiv();
  aboutContainer.classList.add("container-about");
  const newImgInAbout1 = createMyImage();

  const paragraphMyBackground = createTextParagraph(contentMyBackground);
  paragraphMyBackground.classList.add("paragraph-my-background");

  const paragraphMyHobbies = createTextParagraph(contentMyHobbies);
  paragraphMyHobbies.classList.add("paragraph-my-hobbies");

  const buttonContactMe = createActionButton();
  buttonContactMe.dataset.nav = "contact";
  buttonContactMe.classList.add("action-button-wide");
  buttonContactMe.textContent = "Contact me";
  const arrowIcon = createArrowIcon();

  buttonContactMe.prepend(arrowIcon);
  buttonContactMe.addEventListener("click", loadContentContact);

  aboutContainer.append(
    newImgInAbout1,
    paragraphMyBackground,
    paragraphMyHobbies,
    buttonContactMe
  );

  mainContainer.replaceChildren(aboutContainer);
}

function validateInput(input, errorElement, options = {}) {
  const value = input.value.trim();
  const length = value.length;
  const name = input.id.charAt(0).toUpperCase() + input.id.slice(1);

  let isValid = true;
  let errorMessage = "";

  input.style.borderColor = "";

  if (options.type === "email") {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if ((value && !emailRegex.test(value)) || value === "") {
      isValid = false;
      errorMessage = "Please enter a valid email address";
    } else {
      isValid = true;
    }
  }

  if (options.minLength || options.maxLength) {
    if (value.length < options.minLength) {
      isValid = false;
      errorMessage = `The ${name} must be at least ${options.minLength} characters long.`;
    } else if (value.length >= options.maxLength) {
      isValid = false;
      errorMessage = `The ${name} must not exceed ${options.maxLength} characters.`;
    } else {
      isValid = true;
    }
  }

  if (name.toLowerCase() === "message") {
    if (value.length <= 0) {
      isValid = false;
      errorMessage = `The ${name} cannot be empty.`;
    } else if (value.length >= options.maxLength) {
      isValid = false;
      errorMessage = `The ${name} must not exceed ${options.maxLength} characters.`;
    } else {
      isValid = true;
    }
  }

  if (name.toLowerCase() === "technologies") {
    if (value.length <= 0) {
      isValid = false;
      errorMessage = "Please add some technologies.";
    } else {
      isValid = true;
    }
  }

  if (!isValid) {
    errorElement.textContent = errorMessage;
    errorElement.style.display = "block";
    input.style.borderColor = "red";
  } else {
    errorElement.style.display = "none";
  }
  return { isValid, errorMessage };
}

function loadContentContact() {
  const contactContainer = createDiv();
  contactContainer.classList.add("contact-container");
  const title = createH3();
  title.textContent = "Contact me";

  const form = createForm();
  form.id = "contactForm";
  form.classList.add("contact-form");
  form.noValidate = true;

  const inputContainer = createDiv();
  inputContainer.classList.add("inputs-container");

  const contactFormPart1 = createDiv();
  contactFormPart1.classList.add("contact-form-part-1");
  const contactFormPart2 = createDiv();
  contactFormPart2.classList.add("contact-form-part-2");

  const nameOptions = {
    minLength: 3,
    maxLength: 20,
    required: true,
  };
  const emailOptions = {
    type: "email",
    required: true,
  };
  const messageOptions = {
    minLength: 1,
    maxLength: 100,
    required: true,
  };
  const inputName = createInputDiv("Name", "Your Name", nameOptions);
  inputName.classList.add("input-container");

  const inputEmail = createInputDiv("Email", "email@example.com", emailOptions);
  inputEmail.classList.add("input-container");

  const inputMessage = createInputDiv(
    "Message",
    "Hello, my name is . . .",
    messageOptions
  );
  inputMessage.classList.add("input-container", "input-message");

  const buttonSend = createActionButton();
  buttonSend.type = "submit";
  buttonSend.textContent = "Send message";
  buttonSend.classList.add(
    "nav-btn",
    "submit-button",
    "action-button-wide",
    "send-message-button"
  );

  contactFormPart1.append(inputName, inputEmail);
  contactFormPart2.append(inputMessage);
  form.append(contactFormPart1, contactFormPart2, buttonSend);
  contactContainer.append(title, form);
  mainContainer.replaceChildren(contactContainer);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = nameInput.parentElement.querySelector(".error-input");
    const emailError = emailInput.parentElement.querySelector(".error-input");
    const messageError =
      messageInput.parentElement.querySelector(".error-input");

    const nameValid = validateInput(nameInput, nameError, nameOptions);
    const emailValid = validateInput(emailInput, emailError, emailOptions);
    const messageValid = validateInput(
      messageInput,
      messageError,
      messageOptions
    );

    const isFormValid =
      nameValid.isValid && emailValid.isValid && messageValid.isValid;

    if (isFormValid) {
      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
      };
      contentMessages.push(formData);
      console.log("Formularz", formData);
      this.reset();
    } else {
      if (!nameValid.isValid) nameInput.focus();
    }
  });
}

function showMessage({ name, email, message }) {
  const messageWrapper = createDiv();
  messageWrapper.classList.add("message-wrapper");
  const nameText = createP();
  nameText.textContent = `Name: ${name}`;
  const emailText = createP();
  emailText.textContent = `Email: ${email}`;
  const messageText = createP();
  messageText.textContent = `Message: ${message}`;
  messageWrapper.append(nameText, emailText, messageText);
  return messageWrapper;
}
function showAllMessages(arr) {
  const messagesWrapper = createDiv();
  messagesWrapper.classList.add("messages-wrapper");
  arr.forEach((message) => {
    const newMessage = showMessage(message);
    messagesWrapper.appendChild(newMessage);
  });
  return messagesWrapper;
}
function loadContentMessages() {
  const messagesContainer = createDiv();
  const allMessages = showAllMessages(contentMessages);
  messagesContainer.appendChild(allMessages);
  mainContainer.replaceChildren(messagesContainer);
}
defaultButton.click(navigation("home"));
