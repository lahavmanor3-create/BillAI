import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const RARITY_CONFIG = {
  common: { gradient: 'from-slate-400 to-slate-600', glow: 'shadow-slate-500/50' },
  uncommon: { gradient: 'from-green-400 to-green-600', glow: 'shadow-green-500/50' },
  rare: { gradient: 'from-blue-400 to-blue-600', glow: 'shadow-blue-500/50' },
  epic: { gradient: 'from-purple-400 to-purple-600', glow: 'shadow-purple-500/50' },
  legendary: { gradient: 'from-yellow-400 to-red-500', glow: 'shadow-yellow-500/50' }
};

type AchievementRarity = keyof typeof RARITY_CONFIG;

interface Achievement {
  id?: string;
  name: string;
  desc: string;
  icon: string;
  rarity: AchievementRarity;
}

export function showAchievementUnlock(achievement: Achievement) {
  const config = RARITY_CONFIG[achievement.rarity] || RARITY_CONFIG.common;

  toast.custom((t) => (
    <motion.div
      initial={{ opacity: 0, y: -50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.8 }}
      className={`bg-gradient-to-r ${config.gradient} p-4 rounded-xl shadow-2xl ${config.glow} max-w-md`}
    >
      <div className="flex items-center gap-3 text-white">
        <div className="relative">
          <Trophy className="w-8 h-8" />
          <Sparkles className="w-4 h-4 absolute -top-1 -right-1 animate-pulse" />
        </div>
        <div className="flex-1">
          <div className="font-bold text-lg">Achievement Unlocked!</div>
          <div className="text-sm opacity-90 flex items-center gap-2">
            <span className="text-2xl">{achievement.icon}</span>
            <span>{achievement.name}</span>
          </div>
          <div className="text-xs opacity-75 mt-1">{achievement.desc}</div>
        </div>
      </div>
    </motion.div>
  ), {
    duration: 5000
  });
}
