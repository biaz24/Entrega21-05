import { StyleSheet, Text, View, Button, Image } from "react-native";

import { useNavigation } from "@react-navigation/native";

import { useRoute } from "@react-navigation/native";

export default function Home() {
  const navigation = useNavigation();
  const route = useRoute();
  const { usuario } = route.params;

  return (
    <View style={styles.container}>
      {/* depois testar com crase */}
      <Text style={styles.top}>Bem-vindo {usuario}</Text>
      <View style={styles.textos}>
        <Text style={styles.text1}>Site da Bia</Text>
        <Text style={styles.text}>Obrigada por acessar o meu site!!</Text>
        <Text style={styles.text}> Até a próxima</Text>
        <Image
          source={require("../j j.png")}
          style={{ width: "80%", height: "80%" }}
        />
      </View>
      <Text style={styles.text}>Voltar para login</Text>
      <Button
        title="Login"
        color="#d598a7ff"
        onPress={() => navigation.navigate("Login")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "pink",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: 10,
    gap: 10,
  },
  textos: {
    backgroundColor: "#e9a9b9ff",
    flex: 8,
    padding: 30,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,

    alignItems: "center",
  },
  text: {
    fontSize: 18,
  },
  top: {
    fontSize: 30,
    flex: 1,
    backgroundColor: "pink",
    color: "#524249ff",
    fontWeight: "bold",
    padding: 50,
  },
  text1: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#524249ff",
  },
});
