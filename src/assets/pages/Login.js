import { StyleSheet, Text, View, Button, TextInput, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

export default function Login() {
  const navigation = useNavigation();

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.txt}>LOGIN</Text>

      <View style={styles.form}>
        <Text style={styles.textform}>Insira suas informações</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu Usuario"
          value={usuario}
          onChangeText={(value) => setUsuario(value)}
        />

        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          value={senha}
          secureTextEntry={true}
          onChangeText={(value) => setSenha(value)}
        />

        <Button
          title="ENTRAR"
          color="#d897b4ff"
          onPress={() => {
            if (usuario === "bia" && senha === "123") {
              navigation.navigate("Home", { usuario: usuario });
            } else if (usuario === "" || senha === "") {
              alert("usuario ou senha vazia, digite a senha ou email");
            } else {
              alert("usuario ou senha invalido");
            }
          }}
        />
      </View>
      <Text>Não tem um login? Cadastre-se agora</Text>
      <Button
        title="Ir para cadastro"
        color="#d897b4ff"
        onPress={() => navigation.navigate("Cadastro")}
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
    gap: 7,
  },
  top: {
    flex: 1,
    backgroundColor: "pink",

    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },

  form: {
    backgroundColor: "#e9a9b9ff",
    padding: 30,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    gap: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    height: 25,
    width: 150,
    textAlign: "center",
    color: "#67535cff",
  },
  txt: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#67535cff",
  },
});
