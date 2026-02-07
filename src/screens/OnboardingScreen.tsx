import React, { useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

const { width, height } = Dimensions.get("window");

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const slides = [
  {
    id: "1",
    title: "Plan Your Trip",
    description: "Save places and book your perfect \n trip with Tour travel App",
    image: require("../../assets/image 245.jpg"),
  },
  {
    id: "2",
    title: "Begin The Adventure",
    description:
      "Begin The Tour Travel App with Alone or \n your family & friends",
    image: require("../../assets/image 247.jpg"),
  },
  {
    id: "3",
    title: "Enjoy Your Trip",
    description: "Enjoy Your Tour Travel Package and \n stay relax",
    image: require("../../assets/image 246.jpg"),
  },
];

export default function OnboardingScreen() {
  const navigation = useNavigation<NavProp>();
  const flatListRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const onNext = () => {
    if (index < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      navigation.replace("SignIn");
    }
  };

  return (
    <View style={styles.container}>
      {/* Skip – middle right */}
      <TouchableOpacity
        style={styles.skip}
        onPress={() => navigation.replace("SignIn")}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slider */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={(e) => {
          const slideIndex = Math.round(
            e.nativeEvent.contentOffset.x / width
          );
          setIndex(slideIndex);
        }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            {/* Image */}
            <Image source={item.image} style={styles.image} />

            {/* Dots */}
            <View style={styles.dots}>
              {slides.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    index === i && styles.activeDot,
                  ]}
                />
              ))}
            </View>

            {/* Title */}
            <Text style={styles.title}>{item.title}</Text>

            {/* Description */}
            <Text style={styles.desc}>{item.description}</Text>
          </View>
        )}
      />

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.buttonText}>
          {index === slides.length - 1 ? "Get Started" : "Next"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  /* Skip */
  skip: {
    position: "absolute",
    top: height / 2 - 10, // middle-right
    right: 30,
    zIndex: 10,
  },
  skipText: {
    color: "#151313ff",
    fontSize: 16,
  },

  /* Slide */
  slide: {
    width,
    alignItems: "center",
    paddingTop: 90,
    paddingHorizontal: 20,
  },

  image: {
    width: 360,
    height: 280,
    resizeMode: "contain",
    marginTop:60,
  },

  /* Dots */
  dots: {
    flexDirection: "row",
    marginTop: 45,
    justifyContent: "center",
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: "#ccc",
    borderRadius: 4,
    marginHorizontal: 5,
  },
  activeDot: {
    width: 20,
    backgroundColor: "#0A5AD4",
  },

  /* Text */
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 70,
  },
  desc: {
    textAlign: "center",
    color: "#2c2828ff",
    marginTop: 12,
    fontSize: 14,
  },

  /* Button */
  button: {
    width: "90%",
    height: 50,
    backgroundColor: "#0A4DBA",
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginBottom: 70,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
  },
});