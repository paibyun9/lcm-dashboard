// src/utils/dateUtils.js

// 'YYYY-MM-DD' → JS Date 객체
export function parseYMD(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// 두 날짜 문자열 사이 일수 차이(절댓값)
export function daysBetween(dateStrA, dateStrB) {
  const a = parseYMD(dateStrA);
  const b = parseYMD(dateStrB);
  const diffMs = a - b;
  const dayMs = 1000 * 60 * 60 * 24;
  return Math.abs(Math.round(diffMs / dayMs));
}

// 두 날짜가 n일 이내인지?
export function isWithinNDays(dateStrA, dateStrB, n) {
  return daysBetween(dateStrA, dateStrB) <= n;
}

// 30일 이내인지?
export function isWithin30Days(dateStrA, dateStrB) {
  return isWithinNDays(dateStrA, dateStrB, 30);
}

// 최근 n일(start ~ end) 구하기
export function lastNDaysRange(n, today = new Date()) {
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const start = new Date(end);
  start.setDate(end.getDate() - (n - 1));
  return { start, end };
}

// 주어진 날짜가 최근 n일 안에 있는지?
export function isInLastNDays(dateStr, n, today = new Date()) {
  const target = parseYMD(dateStr);
  const { start, end } = lastNDaysRange(n, today);
  return target >= start && target <= end;
}

// 최근 30일?
export function isInLast30Days(dateStr, today = new Date()) {
  return isInLastNDays(dateStr, 30, today);
}

// 최근 n일 vs 이전 n일 비교
export function compareLastTwoPeriods(eventDateStrs, n = 30, today = new Date()) {
  const { start: lastStart, end: lastEnd } = lastNDaysRange(n, today);

  const prevEnd = new Date(lastStart);
  prevEnd.setDate(prevEnd.getDate() - 1);

  const prevStart = new Date(prevEnd);
  prevStart.setDate(prevStart.getDate() - (n - 1));

  const countInRange = (start, end) => {
    return eventDateStrs.reduce((count, s) => {
      const d = parseYMD(s);
      return (d >= start && d <= end) ? count + 1 : count;
    }, 0);
  };

  const lastCount = countInRange(lastStart, lastEnd);
  const prevCount = countInRange(prevStart, prevEnd);

  return {
    today,
    n,
    last: { start: lastStart, end: lastEnd, count: lastCount },
    prev: { start: prevStart, end: prevEnd, count: prevCount },
    diff: lastCount - prevCount,
  };
}
