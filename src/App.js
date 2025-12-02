import React from "react";
import LCMDashboard from "./LCMDashboard.js"; // ← .js 확장자 필수 (ESM)

export default function App() {
  const role = process.env.REACT_APP_ROLE || 'viewer';
  const isAdmin = role === 'admin';

  return (
    <div className="p-4">
      <header className="flex items-center gap-3 mb-4">
        <h1 className="text-xl font-bold">LCM Dashboard</h1>
        <span
          className={`px-2 py-0.5 rounded border text-xs ${
            isAdmin ? 'bg-green-50 border-green-300 text-green-700' : 'bg-gray-100 border-gray-300 text-gray-600'
          }`}
        >
          {isAdmin ? 'Admin' : 'Read-only'}
        </span>
      </header>

      {/* 기존 대시보드 본문 */}
 <LCMDashboard isAdmin={isAdmin} />
    </div>
  );
}
