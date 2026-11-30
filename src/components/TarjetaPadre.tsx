import { View, Text, StyleSheet } from "react-native";

export default function Tarjetapadre() {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Nombre de producto</Text>
      <Text style={estilos.valores}>Valor unitario</Text>
      <Text style={estilos.valor}>Valor total</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
  alignItems: "center",
  justifyContent: "center",
  marginVertical: 20,
},
  valores: {
    color: "#12e6b8",
    fontSize: 20,
  },
  valor:{
    color:"rgba(17, 129, 110, 0.77)",
    fontSize: 20
  },

  titulo: {
    color: "#281cd3",
    fontSize: 30,
  },
});