import { demoUsers } from "./demo-data.js";

const DEMO_SESSION_KEY = "commute-demo:employee-session";
const DEMO_TOKEN = "demo-employee-01";

export function getEmployeeSessionToken() {
  return sessionStorage.getItem(DEMO_SESSION_KEY);
}

export function loginDemoEmployee(name, phone) {
  const normalizedName = String(name || "").trim();
  const normalizedPhone = String(phone || "").replace(/\D/g, "");

  if (
    normalizedName !== "테스트직원1" ||
    normalizedPhone !== "01012345678"
  ) {
    throw new Error("이름 또는 전화번호를 확인해 주세요.");
  }

  sessionStorage.setItem(DEMO_SESSION_KEY, DEMO_TOKEN);
}

export function clearEmployeeSession() {
  sessionStorage.removeItem(DEMO_SESSION_KEY);
}

export async function getCurrentEmployee() {
  if (getEmployeeSessionToken() !== DEMO_TOKEN) {
    location.replace(
      new URL("../../employee/login.html", import.meta.url).href
    );
    return null;
  }

  return {
    ...demoUsers[0],
    name: "테스트직원1",
    phone: "010-1234-5678",
    job_title: demoUsers[0].position,
    status: "active",
    app_approval_status: "approved",
  };
}

export async function logoutEmployee() {
  clearEmployeeSession();

  location.replace(
    new URL("../../employee/login.html", import.meta.url).href
  );
}