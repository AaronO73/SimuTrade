import React from "react";

const AchievementList = ({ achievements }) => (
  <div className="gradient-card p-6">
    <h3 className="text-lg font-semibold text-white mb-4">Achievements</h3>
    <div className="space-y-3">
      {achievements.length === 0 ? (
        <p className="text-sm text-slate-400">Complete trades to unlock achievements.</p>
      ) : (
        achievements.map((achievement) => (
          <div
            key={achievement.badge_key}
            className="flex items-center justify-between rounded-lg bg-slate-900/60 px-4 py-3"
          >
            <div>
              <p className="font-semibold text-white">{achievement.badge_name}</p>
              <p className="text-xs text-slate-400">Unlocked!</p>
            </div>
            <span className="text-brand-accent">★</span>
          </div>
        ))
      )}
    </div>
  </div>
);

export default AchievementList;
