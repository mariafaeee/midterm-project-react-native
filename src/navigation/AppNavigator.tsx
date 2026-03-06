import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import JobFinderScreen from "../screens/JobFinderScreen";
import SavedJobsScreen from "../screens/SavedJobsScreen";
import ApplicationFormScreen from "../screens/ApplicationFormScreen";
import AppliedJobsScreen from "../screens/AppliedJobsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="JobFinder"
        component={JobFinderScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="SavedJobs" component={SavedJobsScreen} />
      <Stack.Screen name="AppliedJobs" component={AppliedJobsScreen} />
      <Stack.Screen
        name="ApplicationForm"
        component={ApplicationFormScreen}
        options={{
          headerBackVisible: false,
          gestureEnabled: false
        }}
      />
    </Stack.Navigator>
  );
}
