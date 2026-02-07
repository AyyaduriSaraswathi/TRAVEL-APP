import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

export default function SignUp() {
  const navigation = useNavigation<any>();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const handleRegistration = async () => {
    // 1️⃣ Check empty fields
    if (!name || !email || !password || !rePassword) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    // 2️⃣ Email validation
    if (!email.includes("@")) {
      Alert.alert("Error", "Enter a valid email");
      return;
    }

    // 3️⃣ Password length
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    // 4️⃣ Password match
    if (password !== rePassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    // 5️⃣ Get existing users
    const storedUsers = await AsyncStorage.getItem("REGISTERED_USERS");
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    // 6️⃣ Check duplicate email
    const emailExists = users.find((u: any) => u.email === email);
    if (emailExists) {
      Alert.alert("Error", "Email already registered");
      return;
    }

    // 7️⃣ Save new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };
    users.push(newUser);
    await AsyncStorage.setItem("REGISTERED_USERS", JSON.stringify(users));

    // 8️⃣ Success
    Alert.alert("Success", "Registration Successful", [
      { text: "OK", onPress: () => navigation.navigate("SignIn") },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        onChangeText={setName}
        value={name}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
        value={email}
      />

      {/* Password */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          style={styles.passwordInput}
          secureTextEntry={!showPassword}
          onChangeText={setPassword}
          value={password}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons name={showPassword ? "eye-off" : "eye"} size={22} />
        </TouchableOpacity>
      </View>

      {/* Re-Password */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Re-Password"
          style={styles.passwordInput}
          secureTextEntry={!showRePassword}
          onChangeText={setRePassword}
          value={rePassword}
        />
        <TouchableOpacity onPress={() => setShowRePassword(!showRePassword)}>
          <Ionicons name={showRePassword ? "eye-off" : "eye"} size={22} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegistration}>
        <Text style={styles.buttonText}>Registration</Text>
      </TouchableOpacity>

      <Text style={styles.texts}>Already have an account?</Text>
      <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
        <Text style={styles.link}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 29, fontWeight: "800", marginVertical: 40 },
  input: {
    height: 50,
    backgroundColor: "#F2F2F2",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 50,
  },
  passwordInput: { flex: 1 },
  button: {
    backgroundColor: "#0A58CA",
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  texts: { textAlign: "center", marginTop: 30, color: "#474444" },
  link: { color: "#0A58CA", fontWeight: "900", textAlign: "center" },
});