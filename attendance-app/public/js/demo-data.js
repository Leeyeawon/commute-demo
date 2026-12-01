/*
 * 전부 가상 데이터입니다.
 * 실제 개인정보와 실제 근무지 좌표는 사용하지 않습니다.
 */

const createdAt = "2026-01-01T00:00:00+09:00";

export const demoWorkplaces = ["A", "B", "C", "D"].map(
  (letter, index) => ({
    id: index + 1,
    name: `테스트현장${letter}`,
    address: `시범용 가상주소 ${letter} — 실제 근무지 아님`,
    latitude: null,
    longitude: null,
    radius: 100,
    is_active: true,
    created_at: createdAt,
    updated_at: createdAt,
  })
);

export const demoWorkShifts = demoWorkplaces.map(
  (workplace, index) => ({
    id: index + 1,
    workplace_id: workplace.id,
    name: `테스트주간조${index + 1}`,
    start_time: index % 2 === 0 ? "08:00:00" : "09:00:00",
    end_time: index % 2 === 0 ? "17:00:00" : "18:00:00",
    break_minutes: 60,
    sort_order: index + 1,
    is_active: true,
    memo: "시범 운영용 가상 시간대",
    created_at: createdAt,
    updated_at: createdAt,
  })
);

export const demoUsers = Array.from(
  { length: 20 },
  (_, index) => {
    const number = index + 1;
    const suffix = String(number).padStart(2, "0");

    const isActive = number <= 18;
    const isAssigned = number <= 16;
    const isPendingApproval = number >= 16 && number <= 18;
    const isTeamLead = number <= 4;

    const workplaceId = isAssigned
      ? (index % 4) + 1
      : null;

    return {
      id: `10000000-0000-4000-8000-${String(number).padStart(12, "0")}`,
      name: `테스트직원${suffix}`,

      // 실제 전화번호로 오해하지 않도록 숫자 번호를 사용하지 않습니다.
      phone: `테스트연락처${suffix}`,
      employee_code: `TEST-${suffix}`,

      department: index % 2 === 0
        ? "테스트소속A"
        : "테스트소속B",

      position: isTeamLead ? "테스트팀장" : "테스트사원",
      status: isActive ? "active" : "inactive",
      app_role: isTeamLead ? "team_lead" : "employee",

      app_approval_status: isPendingApproval
        ? "pending"
        : "approved",

      workplace_id: workplaceId,
      work_shift_id: workplaceId,
      memo: "시범 운영용 가상 직원입니다. 실제 인물이 아닙니다.",

      login_requested_at: isPendingApproval
        ? createdAt
        : null,

      app_approved_at: isPendingApproval
        ? null
        : createdAt,

      app_approved_by: null,
      created_at: createdAt,
      updated_at: createdAt,
    };
  }
);

export const demoAssignments = demoUsers
  .filter((user) => user.workplace_id !== null)
  .map((user, index) => ({
    id: index + 1,
    user_id: user.id,
    workplace_id: user.workplace_id,
    work_shift_id: user.work_shift_id,

    // 조회 날짜에 관계없이 배정된 테스트 직원으로 표시합니다.
    start_date: null,
    end_date: null,

    created_at: createdAt,
    updated_at: createdAt,
  }));

/*
 * 기존 페이지의 중첩 조회에 필요한 관계 정보도 함께 제공합니다.
 * 매번 복사하여 반환하므로 화면 코드가 원본 예시 데이터를
 * 직접 변경하지 않습니다.
 */
export function getDemoTableRows(table) {
  const users = demoUsers.map((user) => ({
    ...user,
    workplaces:
      demoWorkplaces.find(
        (workplace) => workplace.id === user.workplace_id
      ) ?? null,
    work_shifts:
      demoWorkShifts.find(
        (shift) => shift.id === user.work_shift_id
      ) ?? null,
  }));

  const assignments = demoAssignments.map((assignment) => ({
    ...assignment,
    users:
      users.find(
        (user) => user.id === assignment.user_id
      ) ?? null,
    workplaces:
      demoWorkplaces.find(
        (workplace) => workplace.id === assignment.workplace_id
      ) ?? null,
    work_shifts:
      demoWorkShifts.find(
        (shift) => shift.id === assignment.work_shift_id
      ) ?? null,
  }));

  const workplaces = demoWorkplaces.map((workplace) => ({
    ...workplace,
    workplace_users: demoAssignments.filter(
      (assignment) => assignment.workplace_id === workplace.id
    ),
  }));

  const shifts = demoWorkShifts.map((shift) => ({
    ...shift,
    workplaces:
      demoWorkplaces.find(
        (workplace) => workplace.id === shift.workplace_id
      ) ?? null,
    workplace_users: demoAssignments.filter(
      (assignment) => assignment.work_shift_id === shift.id
    ),
  }));

  const tables = {
    users,
    workplaces,
    work_shifts: shifts,
    workplace_users: assignments,

    // 출퇴근 기록 등은 아직 만들어 넣지 않습니다.
    attendance: [],
  };

  return structuredClone(tables[table] ?? []);
}