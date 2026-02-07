import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnboardingScreen from "../screens/OnboardingScreen";
import SignInScreen from "../screens/SignIn";
import SignUpScreen from "../screens/SignUp";
import ResetPassword from "../screens/ResetPassword";
import CheckEmail from "../screens/CheckEmail";
import CreateNewPassword from "../screens/CreateNewPassword";
import EditProfile from "../screens/EditProfile";
import ViewProfile from "../screens/ViewProfile";

export type RootStackParamList = {
  Onboarding: undefined;
  SignIn: undefined;
  SignUp: undefined;
  ResetPassword: undefined;
  CheckEmail: undefined;
  CreateNewPassword:undefined;
  EditProfile: undefined;
  ViewProfile: { profile: any};
};
const Stack = createNativeStackNavigator<RootStackParamList>();
export default function AppNavigator() {
 
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPassword} />
        <Stack.Screen name="CheckEmail" component={CheckEmail} />
        <Stack.Screen name="CreateNewPassword" component={CreateNewPassword}/>
        <Stack.Screen name="EditProfile" component={EditProfile} options={{ title: "EditProfile"}} />
        <Stack.Screen name="ViewProfile" component={ViewProfile} options={{ title: "ViewProfile"}} />
       
      </Stack.Navigator>
    </NavigationContainer>
  );
}