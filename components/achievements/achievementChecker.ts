import { base44 } from '@/api/base44Client';
import { showAchievementUnlock } from './AchievementNotification';

export const ACHIEVEMENTS_DATA = {
  // Getting Started
  first_bill: { name: 'First Steps', desc: 'Add your first bill', icon: 'https://cdn-icons-png.flaticon.com/512/2738/2738558.png', rarity: 'common' as const },
  first_comparison: { name: 'Price Check', desc: 'Run your first comparison', icon: 'https://cdn-icons-png.flaticon.com/512/2311/2311524.png', rarity: 'common' as const },
  first_goal: { name: 'Goal Setter', desc: 'Create your first savings goal', icon: 'https://cdn-icons-png.flaticon.com/512/1534/1534938.png', rarity: 'common' as const },

  // Bill Management
  bills_5: { name: 'Bill Collector', desc: 'Track 5 bills', icon: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png', rarity: 'common' as const },
  bills_10: { name: 'Power Tracker', desc: 'Track 10 bills', icon: 'https://cdn-icons-png.flaticon.com/512/2920/2920277.png', rarity: 'uncommon' as const },
  bills_25: { name: 'Organization Master', desc: 'Track 25 bills', icon: 'https://cdn-icons-png.flaticon.com/512/3594/3594635.png', rarity: 'rare' as const },

  // Savings
  save_50: { name: 'Smart Saver', desc: 'Save $50 total', icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135706.png', rarity: 'common' as const },
  save_100: { name: 'Century Club', desc: 'Save $100 total', icon: 'https://cdn-icons-png.flaticon.com/512/2721/2721788.png', rarity: 'uncommon' as const },
  save_500: { name: 'Half Grand', desc: 'Save $500 total', icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135679.png', rarity: 'rare' as const },
  save_1000: { name: 'Grand Saver', desc: 'Save $1,000 total', icon: 'https://cdn-icons-png.flaticon.com/512/2721/2721666.png', rarity: 'rare' as const },

  // Negotiation
  first_negotiation: { name: 'Smooth Talker', desc: 'Complete first negotiation', icon: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png', rarity: 'uncommon' as const },
  negotiation_success: { name: 'Deal Maker', desc: 'Successfully negotiate a lower rate', icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135768.png', rarity: 'uncommon' as const },

  // Goals
  goal_achieved: { name: 'Goal Getter', desc: 'Achieve your first goal', icon: 'https://cdn-icons-png.flaticon.com/512/2721/2721788.png', rarity: 'uncommon' as const },

  // Provider Switching
  first_switch: { name: 'Change Agent', desc: 'Switch your first provider', icon: 'https://cdn-icons-png.flaticon.com/512/2920/2920277.png', rarity: 'uncommon' as const },

  // Dashboard
  customizer: { name: 'Personal Touch', desc: 'Customize dashboard layout', icon: 'https://cdn-icons-png.flaticon.com/512/1584/1584942.png', rarity: 'uncommon' as const },
};

let unlockedCache = new Set();

export async function checkAndUnlockAchievement(achievementId: string, forceCheck = false) {
  try {
    if (unlockedCache.has(achievementId) && !forceCheck) {
      return false;
    }

    const existing = await base44.entities.Achievement.filter({ achievement_id: achievementId });

    if (existing.length > 0) {
      unlockedCache.add(achievementId);
      return false;
    }

    const achievementData = ACHIEVEMENTS_DATA[achievementId as keyof typeof ACHIEVEMENTS_DATA];
    if (!achievementData) return false;

    await base44.entities.Achievement.create({
      achievement_id: achievementId,
      unlocked_date: new Date().toISOString().split('T')[0],
      progress: 100
    });

    unlockedCache.add(achievementId);
    showAchievementUnlock({ ...achievementData, id: achievementId });

    return true;
  } catch (error) {
    console.error('Error unlocking achievement:', error);
    return false;
  }
}

export async function checkBillAchievements(billCount: number) {
  if (billCount === 1) await checkAndUnlockAchievement('first_bill');
  if (billCount >= 5) await checkAndUnlockAchievement('bills_5');
  if (billCount >= 10) await checkAndUnlockAchievement('bills_10');
  if (billCount >= 25) await checkAndUnlockAchievement('bills_25');
}

export async function checkSavingsAchievements(totalSavings: number) {
  if (totalSavings >= 50) await checkAndUnlockAchievement('save_50');
  if (totalSavings >= 100) await checkAndUnlockAchievement('save_100');
  if (totalSavings >= 500) await checkAndUnlockAchievement('save_500');
  if (totalSavings >= 1000) await checkAndUnlockAchievement('save_1000');
}

export async function checkComparisonAchievement() {
  await checkAndUnlockAchievement('first_comparison');
}

export async function checkNegotiationAchievements(negotiationCount: number, wasSuccessful: boolean) {
  if (negotiationCount === 1) await checkAndUnlockAchievement('first_negotiation');
  if (wasSuccessful) await checkAndUnlockAchievement('negotiation_success');
}

export async function checkGoalAchievements(goalCount: number, goalAchieved: boolean) {
  if (goalCount === 1) await checkAndUnlockAchievement('first_goal');
  if (goalAchieved) await checkAndUnlockAchievement('goal_achieved');
}

export async function checkSwitchAchievement() {
  await checkAndUnlockAchievement('first_switch');
}

export async function checkDashboardCustomization() {
  await checkAndUnlockAchievement('customizer');
}
