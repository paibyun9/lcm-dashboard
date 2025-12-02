// src/LCMDashboard.js

import React from "react";
import { compareLastTwoPeriods } from "./utils/dateUtils.js";

function LCMDashboard() {

// -------------------------------------------------------------
// TODO(analytics v1):
// LCM Analytics 엔진이 사용할 실제 날짜(eventDates) 규칙
//
// 규칙:
// - LCM-server/snapshots 폴더의 파일 이름은
//     snapshot-YYYY-MM-DD.json
//   형태이다.
// - 각 파일의 YYYY-MM-DD를 추출하여 배열로 만든다.
//   예: ["2025-10-28", "2025-10-29", ..., "2025-12-02"]
// - 이 배열을 eventDates 로 정의하고
//   compareLastTwoPeriods(eventDates, n) 에 넣어
//   최근 n일 vs 그 이전 n일 변화량을 계산한다.
//
// 지금은 sampleDates 로 테스트하고 있으며,
// 다음 회차에서 eventDates 로 교체할 예정이다.
// -------------------------------------------------------------

  // 예시 데이터: 나중에는 실제 스냅샷 날짜 리스트로 교체하면 됨
  const sampleDates = [
    "2025-10-10",
    "2025-10-25",
    "2025-11-05",
    "2025-11-15",
    "2025-11-30",
    "2025-12-01",
  ];

  const today = new Date("2025-12-02");

  const analytics30 = compareLastTwoPeriods(sampleDates, 30, today);
  const analytics90 = compareLastTwoPeriods(sampleDates, 90, today);

  console.log("🔍 30일 비교:", analytics30);
  console.log("🔍 90일 비교:", analytics90);

  // ✅ 화면 렌더링
  return (
    <div className="app">
      <h1>LCM Status Dashboard</h1>

      {/* 날짜 분석 섹션 */}
      <section
        style={{
          marginTop: "1rem",
          padding: "1rem",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <h2>최근 {analytics30.n}일 vs 그 이전 {analytics30.n}일</h2>
        <p>증감: {analytics30.diff}</p>

        <h2 style={{ marginTop: "1rem" }}>
          최근 {analytics90.n}일 vs 그 이전 {analytics90.n}일
        </h2>
        <p>증감: {analytics90.diff}</p>
      </section>

      {/* 범례 */}
      <div
        className="legend"
        style={{
          marginTop: "1.5rem",
          display: "flex",
          gap: "1.2rem",
          alignItems: "center",
          fontSize: "0.9rem",
        }}
      >
        <div className="item">
          <span className="dot ok"></span> OK
        </div>
        <div className="item">
          <span className="dot warn"></span> WARN
        </div>
        <div className="item">
          <span className="dot error"></span> ERROR
        </div>
        <div className="item" style={{ opacity: 0.7 }}>
          • 상태별 원형 노드가 부드럽게 표시됩니다
        </div>
      </div>
    </div>
  );
}

export default LCMDashboard;
