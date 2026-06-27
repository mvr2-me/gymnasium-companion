import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "./AuthContext";

// Tracks everything gamification-related for the signed-in student:
// points earned (study hours, paper marks, daily challenges), a redeemable
// balance parents can honor with real-world rewards, a study-hour log,
// streaks, and the weekly study plan ("Make my week").
//
// Points are purely informational here — redeeming a reward just marks
// points as spent in-app. No payment or money transfer happens.

const keyFor = (userId) => `gc_points_v1_${userId}`;

const emptyState = {
  totalPoints: 0,
  redeemedPoints: 0,
  history: [], // { id, type, amount, label, dateISO }
  streakDays: 0,
  lastActiveDate: null,
  studyPlan: {}, // { 'YYYY-MM-DD': [{ id, topic, time, done }] }
  completedChallenges: {}, // { 'YYYY-MM-DD': challengeId }
};

const PointsContext = createContext(null);

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function PointsProvider({ children }) {
  const { currentUser } = useAuth();
  const [state, setState] = useState(emptyState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      setState(emptyState);
      setLoaded(false);
      return;
    }
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(keyFor(currentUser.id));
        setState(raw ? JSON.parse(raw) : emptyState);
      } finally {
        setLoaded(true);
      }
    })();
  }, [currentUser?.id]);

  const persist = async (next) => {
    setState(next);
    if (currentUser) {
      await AsyncStorage.setItem(keyFor(currentUser.id), JSON.stringify(next));
    }
  };

  const bumpStreak = (prev) => {
    const today = todayISO();
    if (prev.lastActiveDate === today) return prev.streakDays;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    return prev.lastActiveDate === yesterday ? prev.streakDays + 1 : 1;
  };

  const addPoints = async (amount, label, type = "general") => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      amount,
      label,
      dateISO: new Date().toISOString(),
    };
    const next = {
      ...state,
      totalPoints: state.totalPoints + amount,
      history: [entry, ...state.history].slice(0, 200),
      streakDays: bumpStreak(state),
      lastActiveDate: todayISO(),
    };
    await persist(next);
    return next;
  };

  // 1 study hour = 10 points, per the reward structure.
  const logStudyHours = (hours) =>
    addPoints(Math.round(hours * 10), `${hours}h study logged`, "study");

  // Paper solving: 100 marks = 100 points (1:1), scaled to marks scored.
  const recordPaperScore = (marksScored, totalMarks, paperTitle) => {
    const points = Math.round((marksScored / totalMarks) * 100);
    return addPoints(points, `${paperTitle}: ${marksScored}/${totalMarks} marks`, "paper");
  };

  const completeChallenge = async (challengeId, difficultyPoints, label) => {
    const today = todayISO();
    if (state.completedChallenges[today] === challengeId) return state;
    const next = {
      ...state,
      completedChallenges: { ...state.completedChallenges, [today]: challengeId },
    };
    await persist(next);
    return addPoints(difficultyPoints, label, "challenge");
  };

  const recordQuizPoints = (amount, label) => addPoints(amount, label, "quiz");

  // Self-deductable redemption — parent honors the CHF reward manually.
  const redeemPoints = async (amount) => {
    const balance = state.totalPoints - state.redeemedPoints;
    if (amount > balance) throw new Error("Not enough points to redeem.");
    const next = { ...state, redeemedPoints: state.redeemedPoints + amount };
    await persist(next);
  };

  const setStudyPlanForWeek = async (plan) => {
    await persist({ ...state, studyPlan: { ...state.studyPlan, ...plan } });
  };

  const toggleStudyPlanItem = async (dateISO, itemId) => {
    const items = state.studyPlan[dateISO] || [];
    const nextItems = items.map((it) => (it.id === itemId ? { ...it, done: !it.done } : it));
    await persist({ ...state, studyPlan: { ...state.studyPlan, [dateISO]: nextItems } });
  };

  const balance = state.totalPoints - state.redeemedPoints;

  const value = useMemo(
    () => ({
      ...state,
      balance,
      loaded,
      addPoints,
      logStudyHours,
      recordPaperScore,
      completeChallenge,
      recordQuizPoints,
      redeemPoints,
      setStudyPlanForWeek,
      toggleStudyPlanItem,
    }),
    [state, loaded]
  );

  return <PointsContext.Provider value={value}>{children}</PointsContext.Provider>;
}

export function usePoints() {
  const ctx = useContext(PointsContext);
  if (!ctx) throw new Error("usePoints must be used within PointsProvider");
  return ctx;
}
