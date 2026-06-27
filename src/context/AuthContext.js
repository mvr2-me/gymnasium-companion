import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Local-only auth for the prototype: accounts are stored on-device via
// AsyncStorage. No network calls, no real password hashing — this is
// NOT production-secure, but it gives a working register/login flow
// and a per-user profile that the rest of the app can build on.

const USERS_KEY = "gc_users_v1";
const SESSION_KEY = "gc_session_v1";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState({});
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const rawUsers = await AsyncStorage.getItem(USERS_KEY);
        const rawSession = await AsyncStorage.getItem(SESSION_KEY);
        if (rawUsers) setUsers(JSON.parse(rawUsers));
        if (rawSession) setCurrentUserId(JSON.parse(rawSession));
      } catch (e) {
        console.warn("Failed to restore auth state", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persistUsers = async (next) => {
    setUsers(next);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(next));
  };

  const register = async ({ name, email, password, age, parentEmail }) => {
    const key = email.trim().toLowerCase();
    if (!key || !password) {
      throw new Error("Email and password are required.");
    }
    if (users[key]) {
      throw new Error("An account with this email already exists.");
    }
    const newUser = {
      id: key,
      name: name?.trim() || "Student",
      email: key,
      password, // prototype only — never store plaintext passwords in production
      age: age ? Number(age) : null,
      parentEmail: parentEmail?.trim().toLowerCase() || null,
      syllabusTopics: [],
      onboarded: false,
      createdAt: new Date().toISOString(),
    };
    const next = { ...users, [key]: newUser };
    await persistUsers(next);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(key));
    setCurrentUserId(key);
    return newUser;
  };

  const login = async ({ email, password }) => {
    const key = email.trim().toLowerCase();
    const user = users[key];
    if (!user || user.password !== password) {
      throw new Error("Invalid email or password.");
    }
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(key));
    setCurrentUserId(key);
    return user;
  };

  const logout = async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setCurrentUserId(null);
  };

  const updateCurrentUser = async (patch) => {
    if (!currentUserId) return;
    const next = {
      ...users,
      [currentUserId]: { ...users[currentUserId], ...patch },
    };
    await persistUsers(next);
  };

  const currentUser = currentUserId ? users[currentUserId] : null;

  const value = useMemo(
    () => ({
      loading,
      currentUser,
      register,
      login,
      logout,
      updateCurrentUser,
    }),
    [loading, currentUser, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
