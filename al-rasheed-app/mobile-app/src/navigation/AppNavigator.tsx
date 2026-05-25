import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import CoursesScreen from '../screens/Courses/CoursesScreen';
import AnnouncementsScreen from '../screens/Announcements/AnnouncementsScreen';
import ScheduleScreen from '../screens/ScheduleScreen';
import ProfileScreen from '../screens/ProfileScreen';
import GradesScreen from '../screens/GradesScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type AuthStackParamList = {
  Login: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  Profile: undefined;
  Settings: undefined;
  Notifications: undefined;
  Privacy: undefined;
  Help: undefined;
  Contact: undefined;
  Courses: undefined;
  Announcements: undefined;
  Schedule: undefined;
  Grades: undefined;
};

const Stack = createStackNavigator<>();

export function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}

export function MainNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MainTabs" component={DashboardScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Courses" component={CoursesScreen} />
      <Stack.Screen name="Announcements" component={AnnouncementsScreen} />
      <Stack.Screen name="Schedule" component={ScheduleScreen} />
      <Stack.Screen name="Grades" component={GradesScreen} />
    </Stack.Navigator>
  );
}
