import {
  loginDemoEmployee,
} from "./employeeAuth.js";

const form = document.getElementById("phoneLoginForm");
const nameInput = document.getElementById("userNameInput");
const phoneInput = document.getElementById("phoneInput");
const submitButton = document.getElementById("loginSubmitBtn");

if (nameInput) {
  nameInput.readOnly = false;
  nameInput.value = "";
  nameInput.placeholder = "테스트직원1";
}

if (phoneInput) {
  phoneInput.readOnly = false;
  phoneInput.type = "tel";
  phoneInput.removeAttribute("pattern");
  phoneInput.value = "";
  phoneInput.placeholder = "010-1234-5678";
}

if (submitButton) {
  submitButton.textContent = "데모 로그인";
}

const description = document.querySelector(".login-card > p");
const guide = document.querySelector(".login-guide");

if (description) {
  description.textContent = "테스트 계정으로 직원 앱을 체험하세요.";
}

if (guide) {
  guide.textContent =
    "이름: 테스트직원1 / 전화번호: 010-1234-5678";
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    loginDemoEmployee(nameInput.value, phoneInput.value);
    location.replace("./index.html");
  } catch (error) {
    alert(error.message);
  }
});