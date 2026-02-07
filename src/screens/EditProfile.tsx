import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Ionicons } from "@expo/vector-icons";

type Props = NativeStackScreenProps<RootStackParamList, "EditProfile">;

export default function EditProfile({ navigation }: Props) {
  const [image, setImage] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [date, setDate] = useState("");

  // Pick image
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const updateProfile = () => {
    navigation.navigate("ViewProfile", {
      profile: { image, name, email, phone, gender, date }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Profile</Text>
      
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <Image
          source={
            image
              ? { uri: image }
              : { uri: "https://image2url.com/r2/default/images/1767423898434-8530b4c7-a070-4f93-866c-a2cc03a3aa8e.jpg" }
          }
          style={styles.avatar}
        />
        
        <TouchableOpacity style={styles.editIcon} onPress={pickImage}>
          <Ionicons name="camera" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Inputs */}
      <TextInput
        placeholder="Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Phone"
        style={styles.input}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      {/* Gender & Date Row */}
      <View style={styles.row}>
        <TextInput
          placeholder="Gender"
          style={[styles.input, styles.halfInput]}
          value={gender}
          onChangeText={setGender}
        />

        <TextInput
          placeholder="Date"
          style={[styles.input, styles.halfInput]}
          value={date}
          onChangeText={setDate}
        />
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={updateProfile}>
        <Text style={styles.buttonText}>Update Profile</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20
  },
 title: {
    fontSize: 23,
    fontWeight: "bold",
    marginBottom: 20,
    marginHorizontal:4,
    textAlign:"center",
    marginTop: 50,
 },
  avatarContainer: {
    alignSelf: "center",
    marginBottom: 25
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60
  },

  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#0b5ed7",
    padding: 8,
    borderRadius: 20
  },

  input: {
    backgroundColor: "#f2f2f2",
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  halfInput: {
    width: "48%"
  },

  button: {
    backgroundColor: "#0b5ed7",
    padding: 16,
    borderRadius: 10,
    marginTop: 140
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16
  }
});