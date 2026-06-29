const logInForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");
const userName = document.querySelector("#username");
const userPassword = document.querySelector("#password");
const eyeSpan = document.querySelector(".pass-box span");
const popup = document.querySelector(".pop-up");

let users = JSON.parse(localStorage.getItem("users")) || [];
const CURRENT_USER_KEY = "currentUser";

const hideRegisterErrors = () => {
  document.querySelector(".user-exist")?.classList?.remove("visible");
  document.querySelector(".user-empty")?.classList?.remove("visible");
  document.querySelector(".pass-empty")?.classList?.remove("visible");
};

const hideLoginErrors = () => {
  document.querySelectorAll(".incorrect").forEach((elm) => {
    elm.style.display = "none";
  });
  document.querySelectorAll(".error-msg").forEach((elm) => {
    elm.style.display = "none";
  });
};

if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    hideRegisterErrors();
    const username = userName?.value.trim() || "";
    const password = userPassword?.value.trim() || "";
    if (!username || !password) {
      if (!username)
        document.querySelector(".user-empty").style.display = "flex";
      if (!password)
        document.querySelector(".pass-empty").style.display = "flex";
      return;
    }
    const existingUser = users.find((user) => user.username === username);
    if (existingUser) {
      document.querySelector(".user-exist").style.display = "flex";
      return;
    }
    const userObj = { username, password };
    users.push(userObj);
    localStorage.setItem("users", JSON.stringify(users));
    if (userName) userName.value = "";
    if (userPassword) userPassword.value = "";
    popup.style.display = "flex";
    popup.style.top = "0";
    setTimeout(() => {
      popup.style.top = "-100%";
    }, 2000);
    setTimeout(() => {
      popup.style.display = "none";
      window.location.href = "./login.html";
    }, 3000);
  });
}

if (logInForm) {
  logInForm.addEventListener("submit", (e) => {
    e.preventDefault();
    hideLoginErrors();
    const username = userName?.value.trim() || "";
    const password = userPassword?.value.trim() || "";
    if (!username || !password) {
      document.querySelectorAll(".error-msg").forEach((elm) => {
        elm.style.display = "flex";
      });
      return;
    }
    const existingUser = users.find((user) => user.username === username);
    if (!existingUser || existingUser.password !== password) {
      document.querySelectorAll(".incorrect").forEach((elm) => {
        elm.style.display = "flex";
      });
      return;
    }
    localStorage.setItem(CURRENT_USER_KEY, existingUser.username);
    window.location.href = "./HTML/index.html";
  });
}

if (eyeSpan && userPassword) {
  eyeSpan.addEventListener("click", () => {
    if (eyeSpan.classList.contains("eye-close")) {
      eyeSpan.innerHTML = '<i class="ri-eye-line"></i>';
      eyeSpan.classList.remove("eye-close");
      eyeSpan.classList.add("eye-open");
      userPassword.setAttribute("type", "text");
    } else {
      eyeSpan.innerHTML = '<i class="ri-eye-close-line"></i>';
      eyeSpan.classList.add("eye-close");
      eyeSpan.classList.remove("eye-open");
      userPassword.setAttribute("type", "password");
    }
  });
}
