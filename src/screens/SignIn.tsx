import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FontAwesome, Ionicons } from "@expo/vector-icons";

export default function SignInScreen() {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      // 🔐 GET USER DATA SAVED FROM RESET PASSWORD
      const data = await AsyncStorage.getItem(`user_${email}`);

      if (!data) {
        Alert.alert("Error", "User not found. Please sign up.");
        return;
      }

      const user = JSON.parse(data);

      // 🔑 PASSWORD CHECK
      if (user.password !== password) {
        Alert.alert("Error", "Invalid password");
        return;
      }

      // ✅ SAVE LOGGED IN USER
      await AsyncStorage.setItem("LOGGED_IN_USER", JSON.stringify(user));

      Alert.alert("Success", "Login Successful 🎉");
      navigation.navigate("EditProfile"); // or Home
    } catch (error) {
      Alert.alert("Error", "Login failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          style={styles.passwordInput}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons name={showPassword ? "eye-off" : "eye"} size={22} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate("ResetPassword")}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSignIn}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <Text style={styles.or}>or sign in using</Text>

      <View style={styles.socialContainer}>
        <TouchableOpacity
          style={[styles.socialButton, styles.facebook]}
          onPress={() => Linking.openURL("https://www.facebook.com/login.php/")}
        >
          <FontAwesome name="facebook" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.socialButton, styles.twitter]}
          onPress={() => Linking.openURL("https://x.com/login")}
        >
          <FontAwesome name="twitter" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.socialButton, styles.google]}
          onPress={() => Linking.openURL("https://www.google.com/")}
        >
          <FontAwesome name="google" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <Text style={styles.text}>Don't have an account?</Text>
      <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
        <Text style={styles.link}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 80, backgroundColor: "#fff" },
  title: { fontSize: 27, fontWeight: "bold", marginBottom: 40 },
  input: {
    backgroundColor: "#F2F2F2",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  passwordContainer: {
    flexDirection: "row",
    backgroundColor: "#F2F2F2",
    borderRadius: 8,
    paddingHorizontal: 15,
    height: 50,
    alignItems: "center",
    marginBottom: 20,
  },
  passwordInput: { flex: 1 },
  button: {
    backgroundColor: "#0A58CA",
    padding: 15,
    borderRadius: 8,
  },
  forgot: { color: "#383333", marginBottom: 15 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  or: { textAlign: "center", marginVertical: 25 },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 30,
  },
  socialButton: {
    width: 35,
    height: 35,
    borderRadius: 22.5,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  facebook: { backgroundColor: "#1877F2" },
  twitter: { backgroundColor: "#1DA1F2" },
  google: { backgroundColor: "#DB4437" },
  text: { textAlign: "center", marginTop: 30 },
  link: { textAlign: "center", marginTop: 5, color: "#0A58CA" },
});