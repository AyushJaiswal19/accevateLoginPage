import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function OtpScreen() {
  const navigation = useNavigation<any>();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const router = useRouter();

  const handleSendOtp = () => {
    if (!phone.trim()) {
      Alert.alert("Please enter phone number");
      return;
    }
    Alert.alert("OTP sent");
  };

  const handleVerify = async () => {
    if (otp.trim().length < 4) {
      Alert.alert("Please enter a valid OTP");
      return;
    }

    setIsVerifying(true);
    try {
      const payload = { userid: "1", otp: otp.trim() };
      const response = await fetch(
        "https://aapsuj.accevate.co/flutter-api/verify_otp.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
      if (data?.status === true || data?.status === "true") {
        router.push({ pathname: "/dashboard", params: { data: data } });
      } else {
        Alert.alert(data?.message || "OTP verification failed");
      }
    } catch (err) {
      Alert.alert("Network error. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require("@/assets/images/company_logo.png")}
        resizeMode="contain"
      />

      <Text style={styles.label}>Enter OTP</Text>
      <TextInput
        style={styles.input}
        value={otp}
        onChangeText={setOtp}
        placeholder="Enter OTP"
        keyboardType="number-pad"
        maxLength={6}
      />

      <TouchableOpacity
        style={[styles.button, styles.verifyButton]}
        onPress={handleVerify}
        disabled={isVerifying}
      >
        {isVerifying ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Verify & Continue</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  logo: {
    width: 200,
    height: 100,
    marginTop: 40,
    marginBottom: 30,
  },
  label: {
    alignSelf: "flex-start",
    marginLeft: 8,
    marginTop: 12,
    marginBottom: 6,
    fontSize: 14,
    color: "#333",
  },
  input: {
    width: "100%",
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    width: "100%",
    height: 48,
    borderRadius: 8,
    backgroundColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  verifyButton: {
    backgroundColor: "#0A84FF",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
