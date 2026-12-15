'use client';

import { useState } from 'react';
import { WeeklyProgress } from '../types';
import { formatMinutes, isValidWeeklyGoal, MAX_WEEKLY_GOAL, MIN_WEEKLY_GOAL } from '../utils/calculate';

interface WeeklyGoalProgressProps {
  weeks: WeeklyProgress[];
  goalHours: number;
  onGoalChange: (goalHours: number) => void;
}

export function WeeklyGoalProgress({ weeks, goalHours, onGoalChange }: WeeklyGoalProgressProps) {
  const [draft, setDraft] = useState(String(goalHours));
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = Number(draft);
    if (!isValidWeeklyGoal(next)) {
      setError(`목표는 ${MIN_WEEKLY_GOAL}~${MAX_WEEKLY_GOAL} 사이의 정수로 입력해주세요 (현재 목표 ${goalHours}시간 유지)`);
      return;
    }
    setError('');
    onGoalChange(next);
  };

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2 justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-[#FF6B00]">🎯 주간 목표 진행률</h3>
        <form onSubmit={handleSubmit} noValidate className="flex gap-2 items-center">
          <label htmlFor="weekly-goal" className="text-sm font-bold text-[#FF6B00]">주간 목표</label>
          <input
            id="weekly-goal"
            type="number"
            inputMode="numeric"
            min={MIN_WEEKLY_GOAL}
            max={MAX_WEEKLY_GOAL}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-invalid={error !== ''}
            aria-describedby={error ? 'weekly-goal-error' : undefined}
            className="w-20 px-3 py-2 border border-[#FFD93D] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
          />
          <span className="text-sm font-medium text-[#FF9F1C]">시간</span>
          <button
            type="submit"
            className="bg-gradient-to-r from-[#FFD93D] to-[#FF9F1C] text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity font-bold"
          >
            저장
          </button>
        </form>
      </div>

      {error && (
        <div id="weekly-goal-error" role="alert" className="bg-[#FFF3E0] border border-[#FF9F1C] text-[#FF9F1C] px-4 py-2 rounded-lg mb-4 font-medium">
          {error}
        </div>
      )}

      <ul className="space-y-3">
        {weeks.map(week => {
          const percent = Math.round((week.earnedMinutes / week.goalMinutes) * 100);
          const label = week.firstDay === week.lastDay ? week.firstDay : `${week.firstDay} ~ ${week.lastDay}`;
          return (
            <li key={week.firstDay} className="bg-[#FFF8DC] p-4 rounded-lg">
              <div className="flex flex-wrap gap-x-4 justify-between mb-2 text-sm font-bold">
                <span className="text-[#FF9F1C]">{label}</span>
                <span className="text-[#FF6B00]">
                  {formatMinutes(week.earnedMinutes)} / {formatMinutes(week.goalMinutes)} ({percent}%)
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${label} 목표 진행률`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.min(percent, 100)}
                aria-valuetext={`${percent}%`}
                className="h-2 bg-white rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#FFD93D] to-[#FF9F1C]"
                  style={{ width: `${Math.min(percent, 100)}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
