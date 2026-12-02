import { loginDemoEmployee } from "./employeeAuth.js";

const form = document.getElementById("phoneLoginForm");
const nameInput = document.getElementById("userNameInput");
const phoneInput = document.getElementById("phoneInput");
const submitButton = document.getElementById("loginSubmitBtn");

if (nameInput) {
  nameInput.value = "테스트직원01";
  nameInput.readOnly = true;
}

if (phoneInput) {
  phoneInput.type = "text";
  phoneInput.removeAttribute("pattern");
  phoneInput.removeAttribute("inputmode");
  phoneInput.value = "테스트연락처01";
  phoneInput.readOnly = true;
}

if (submitButton) {
  submitButton.textContent = "테스트직원01로 입장";
}

const description = document.querySelector(".login-card > p");
const guide = document.querySelector(".login-guide");

if (description) {
  description.textContent =
    "실제 개인정보를 사용하지 않는 직원 앱 시연 화면입니다.";
}

if (guide) {
  guide.textContent =
    "아래 버튼을 누르면 테스트직원01로 입장합니다. 관리자 승인은 필요하지 않습니다.";
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  loginDemoEmployee();

  location.replace("./index.html");
});