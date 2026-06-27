import React from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";

import { useAuth } from "../context/AuthContext";
import { colors } from "../theme";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import HomeScreen from "../screens/HomeScreen";
import DailyChallengeScreen from "../screens/DailyChallengeScreen";
import VocabularyScreen from "../screens/VocabularyScreen";
import GrammarScreen from "../screens/GrammarScreen";
import MockExamScreen from "../screens/MockExamScreen";
import PersonaFactScreen from "../screens/PersonaFactScreen";
import FeedbackScreen from "../screens/FeedbackScreen";
import StudyPlanScreen from "../screens/StudyPlanScreen";
import LeaderboardScreen from "../screens/LeaderboardScreen";
import ParentRewardsScreen from "../screens/ParentRewardsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const AuthStackNav = createNativeStackNavigator();
const HomeStackNav = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: "#fff",
  headerTitleStyle: { fontWeight: "700" },
};

function AuthStack() {
  return (
    <AuthStackNav.Navigator screenOptions={{ headerShown: false }}>
      <AuthStackNav.Screen name="Login" component={LoginScreen} />
      <AuthStackNav.Screen name="Register" component={RegisterScreen} />
    </AuthStackNav.Navigator>
  );
}

function HomeStack() {
  return (
    <HomeStackNav.Navigator screenOptions={screenOptions}>
      <HomeStackNav.Screen name="Home" component={HomeScreen} options={{ title: "Gymnasium Companion" }} />
      <HomeStackNav.Screen name="DailyChallenge" component={DailyChallengeScreen} options={{ title: "Daily Challenge" }} />
      <HomeStackNav.Screen name="Vocabulary" component={VocabularyScreen} options={{ title: "Vocabulary" }} />
      <HomeStackNav.Screen name="Grammar" component={GrammarScreen} options={{ title: "Grammar Drills" }} />
      <HomeStackNav.Screen name="MockExam" component={MockExamScreen} options={{ title: "Mock Exam" }} />
      <HomeStackNav.Screen name="PersonaFact" component={PersonaFactScreen} options={{ title: "Today's Discovery" }} />
      <HomeStackNav.Screen name="Feedback" component={FeedbackScreen} options={{ title: "Feedback" }} />
    </HomeStackNav.Navigator>
  );
}

function TabIcon({ emoji }) {
  return <Text style={{ fontSize: 18 }}>{emoji}</Text>;
}

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarIcon: () => (
          <TabIcon
            emoji={
              { HomeTab: "🏠", PlanTab: "📅", LeaderboardTab: "🏆", RewardsTab: "🎁", ProfileTab: "👤" }[route.name]
            }
          />
        ),
      })}
    >
      <Tabs.Screen name="HomeTab" component={HomeStack} options={{ title: "Home" }} />
      <Tabs.Screen name="PlanTab" component={StudyPlanScreen} options={{ title: "Plan" }} />
      <Tabs.Screen name="LeaderboardTab" component={LeaderboardScreen} options={{ title: "Leaderboard" }} />
      <Tabs.Screen name="RewardsTab" component={ParentRewardsScreen} options={{ title: "Rewards" }} />
      <Tabs.Screen name="ProfileTab" component={ProfileScreen} options={{ title: "Profile" }} />
    </Tabs.Navigator>
  );
}

export default function AppNavigator() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!currentUser ? <AuthStack /> : !currentUser.onboarded ? <OnboardingScreen /> : <MainTabs />}
    </NavigationContainer>
  );
}
