import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

export async function getStorage(key: string) {
  if (Platform.OS === "web") {
    return localStorage.getItem(key);
  }
  return await AsyncStorage.getItem(key);
}

export async function setStorage(key: string, value: string) {
  if (Platform.OS === "web") {
    localStorage.setItem(key, value);
    return;
  }
  await AsyncStorage.setItem(key, value);
}