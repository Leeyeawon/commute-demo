import { demoUsers } from "./demo-data.js";

const DEMO_LOGIN_KEY = "commute-demo:employee-login";
const DEMO_TOKEN = "commute-demo-employee-01";

function getDemoEmployee() {
  const employee = demoUsers[0];

  return {
    ...employee,
    job_title: employee.position,
    status: "active",
    app_approval_status: "approved",
  };
}

function isDemoLoggedIn() {
  // 첫 접속은 자동 입장합니다.
  // 직접 로그아웃한 경우에만 로그인이 필요합니다.
  return sessionStorage.getItem(DEMO_LOGIN_KEY) !== "logged-out";
}

export function loginDemoEmployee() {
  sessionStorage.setItem(DEMO_LOGIN_KEY, "logged-in");
  return getDemoEmployee();
}

export function getEmployeeSessionToken() {
  return isDemoLoggedIn() ? DEMO_TOKEN : null;
}

export function clearEmployeeSession() {
  sessionStorage.setItem(DEMO_LOGIN_KEY, "logged-out");
}

export async function getCurrentEmployee() {
  if (!isDemoLoggedIn()) {
    location.replace(
      new URL("../../employee/login.html", import.meta.url).href
    );

    return null;
  }

  return getDemoEmployee();
}

export async function logoutEmployee() {
  clearEmployeeSession();

  location.replace(
    new URL("../../employee/login.html", import.meta.url).href
  );
}