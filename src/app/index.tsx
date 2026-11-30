import Tarjetapadre from "../components/TarjetaPadre";
import Boton from "../components/Boton";
import { StyleSheet, Text, View } from "react-native";

export default function Inicio() {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>App Sena</Text>
      <Tarjetapadre />
      <Boton />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#e5ece5",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 120,
    gap: 20,
  },
  titulo: {
    color: "#ec0808",
    fontSize: 30,
  },
});
