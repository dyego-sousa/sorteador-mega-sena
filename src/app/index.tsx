import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [numeros, setNumeros] = useState([0, 0, 0, 0, 0, 0]);

  function gerarNumeros() {
    let sorteados = [];
    while (sorteados.length < 6) {
      let numero = Math.floor(Math.random() * 60) + 1;
      if (!sorteados.includes(numero)) {
        sorteados.push(numero);
      }
    }
    sorteados.sort((a, b) => a - b); // ordena os números
    setNumeros(sorteados);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pitaco Mega Sena</Text>

      <View style={styles.numerosContainer}>
        {numeros.map((num, index) => (
          <View key={index} style={styles.bola}>
            <Text style={styles.numero}>{num}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.botao} onPress={gerarNumeros}>
        <Text style={styles.textoBotao}>Gerar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
  },
  numerosContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 30,
  },
  bola: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#f1f1f1",
    justifyContent: "center",
    alignItems: "center",
    margin: 8,
    borderWidth: 2,
    borderColor: "#000",
  },
  numero: {
    fontSize: 20,
    fontWeight: "bold",
  },
  botao: {
    backgroundColor: "#008000",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});