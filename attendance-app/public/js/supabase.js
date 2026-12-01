/*
 * 데모 전용 데이터 연결
 *
 * 외부 Supabase 서버와 통신하지 않습니다.
 * 현재 단계:
 * - 관리자 데모 로그인
 * - 빈 목록 조회
 * - 미구현 저장 기능은 오류 반환
 *
 * 원본 운영 저장소에는 적용하지 마세요.
 */
import { getDemoTableRows } from "./demo-data.js";

const DEMO_LOGIN_KEY = "commute-demo:admin-login";

const demoAdmin = {
  id: "00000000-0000-4000-8000-000000000001",
  name: "데모 관리자",
  email: "demo@example.com",
  role: "admin",
  status: "active",
  created_at: "2026-01-01T00:00:00+09:00",
};

function isLoggedIn() {
  // 첫 진입은 데모 계정으로 바로 입장합니다.
  return sessionStorage.getItem(DEMO_LOGIN_KEY) !== "logged-out";
}

function unsupportedError(feature) {
  return {
    code: "DEMO_NOT_IMPLEMENTED",
    message: `데모 연결 준비 중인 기능입니다: ${feature}`,
  };
}

class DemoQuery {
  constructor(table) {
    this.table = table;
    this.filters = [];
    this.singleRow = false;
    this.operation = "조회";
    this.head = false;
  }

  select(columns = "*", options = {}) {
    this.head = options.head === true;
    return this;
  }

  eq(column, value) {
    this.filters.push((row) => row[column] === value);
    return this;
  }

  neq(column, value) {
    this.filters.push((row) => row[column] !== value);
    return this;
  }

  in(column, values) {
    this.filters.push((row) => values.includes(row[column]));
    return this;
  }

  is(column, value) {
    this.filters.push((row) =>
      value === null
        ? row[column] == null
        : row[column] === value
    );
    return this;
  }

  // 일반 테이블은 현재 빈 목록이므로 정렬·범위 결과도 빈 목록입니다.
  order() { return this; }
  limit() { return this; }
  range() { return this; }
  gte() { return this; }
  gt() { return this; }
  lte() { return this; }
  lt() { return this; }
  like() { return this; }
  ilike() { return this; }
  or() { return this; }
  not() { return this; }
  filter() { return this; }
  match() { return this; }

  single() {
    this.singleRow = true;
    return this;
  }

  maybeSingle() {
    this.singleRow = true;
    return this;
  }

  insert() {
    this.operation = "등록";
    return this;
  }

  update() {
    this.operation = "수정";
    return this;
  }

  upsert() {
    this.operation = "저장";
    return this;
  }

  delete() {
    this.operation = "삭제";
    return this;
  }

  async execute() {
    if (this.operation !== "조회") {
      return {
        data: null,
        error: unsupportedError(
          `${this.table} ${this.operation}`
        ),
      };
    }

    let rows =
    this.table === "admin_users"
        ? isLoggedIn()
        ? [{ ...demoAdmin }]
        : []
        : getDemoTableRows(this.table);

    for (const filter of this.filters) {
      rows = rows.filter(filter);
    }

    return {
      data: this.head
        ? null
        : this.singleRow
          ? rows[0] ?? null
          : rows,
      count: rows.length,
      error: null,
    };
  }

  then(resolve, reject) {
    return this.execute().then(resolve, reject);
  }
}

const supabase = {
  from(table) {
    return new DemoQuery(table);
  },

  async rpc(functionName) {
    // 서버 함수는 기능별로 데모 처리 코드를 연결할 예정입니다.
    return {
      data: null,
      error: unsupportedError(functionName),
    };
  },

  auth: {
    async getUser() {
      return {
        data: {
          user: isLoggedIn() ? { ...demoAdmin } : null,
        },
        error: null,
      };
    },

    async getSession() {
      return {
        data: {
          session: isLoggedIn()
            ? { user: { ...demoAdmin } }
            : null,
        },
        error: null,
      };
    },

    async signInWithPassword() {
      // 실제 이메일·비밀번호를 검증하거나 저장하지 않습니다.
      sessionStorage.setItem(DEMO_LOGIN_KEY, "logged-in");

      return {
        data: {
          user: { ...demoAdmin },
          session: { user: { ...demoAdmin } },
        },
        error: null,
      };
    },

    async signOut() {
      sessionStorage.setItem(DEMO_LOGIN_KEY, "logged-out");

      return { error: null };
    },
  },
};

export default supabase;