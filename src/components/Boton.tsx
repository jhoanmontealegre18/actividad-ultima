import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Boton() {
  return (
    <TouchableOpacity style={estilos.boton}>
      <Text style={estilos.texto}>Aumentar</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  boton: {
    backgroundColor: "#17bfe9",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  texto: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "bold",
  },
});