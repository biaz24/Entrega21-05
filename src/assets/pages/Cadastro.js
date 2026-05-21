import { StyleSheet, Text, View, Button, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

export default function Cadastro() {
  const navigation = useNavigation();

  const [usuario, setUsuario] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senha2, setSenha2] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.cadas}>Cadastre-se</Text>
      <Text style={styles.h2}>Comece a navegar em nosso site</Text>

      <View style={styles.form}>
        <Text style={styles.textform}>Insira suas informações</Text>

        <TextInput
          style={styles.txt}
          placeholder="Digite seu Nome"
          value={usuario}
          onChangeText={(value) => setUsuario(value)}
        />
        <TextInput
          style={styles.txt}
          placeholder="Digite seu Email"
          value={email}
          keyboardType="email-address"
          onChangeText={(value) => setEmail(value)}
        />

        <TextInput
          style={styles.txt}
          placeholder="Digite sua senha"
          value={senha}
          secureTextEntry={true}
          onChangeText={(value) => setSenha(value)}
        />
        <TextInput
          style={styles.txt}
          placeholder="Confirme sua senha"
          value={senha2}
          secureTextEntry={true}
          onChangeText={(value) => setSenha2(value)}
        />

        <Button
          title="Cadastrar"
          color="#d897b4ff"
          onPress={() => {
            if (senha === senha2) {
              alert("Cadastro realizado com sucesso");
              navigation.navigate("Home", { usuario: usuario });
            } else if (senha === "" || senha2 == "") {
              alert("senha vazia, por favor digite");
            } else {
              alert("senhas invalidas");
            }
          }}
        />
      </View>

      <Text style={styles.h2}>Navegar para login</Text>
      <Button
        title="Ir para Login"
        color="#d897b4ff"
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
    gap: 7,
  },
  form: {
    backgroundColor: "#e9a9b9ff",
    padding: 30,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    gap: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  txt: {
    backgroundColor: "#fff",
    borderRadius: 10,
    height: 25,
    width: 150,
    textAlign: "center",
    color: "#67535cff",
  },
  cadas: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#67535cff",
  },
  h2: {
    fontSize: 15,
    color: "#524249ff",
  },
  textform: {
    fontSize: 15,
    padding: 10,
  },
});
