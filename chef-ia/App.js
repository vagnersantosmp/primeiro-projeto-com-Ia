import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
      {/* {HEADER} */}
      <View>
        <Text>🧑‍🍳</Text>
        <Text>Chef IA Vagão</Text>
        <Text>Digite Os ingredientes que você tem</Text>
      </View>
      {/* {input} */}
      <TextInput placeholder="Digite os ingredientes"></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
