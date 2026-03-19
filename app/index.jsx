import { Image, Text, View, StyleSheet, Pressable, } from "react-native";
import { use, useEffect, useState } from "react";

export default function Index() {
  const [rodando, setRodando] = useState(false);
  const [tempo, setTempo] = useState(1500);
  
  useEffect(() => {
    let interval;

    if (rodando && tempo > 0) {
      interval = setInterval(() => {
        setTempo((valorAnterior) => valorAnterior - 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [rodando, tempo]);

  const minutos = String(Math.floor(tempo / 60)).padStart(2, "0");
  const segundos = String(tempo % 60).padStart(2, "0");

  
  
  function alternar() {
    setRodando(!rodando);
  }
  
  return (
    <View style={style.container}>
     <Image source={require('./images/relogio.png')} style={style.image}/> 
     <View style={style.actions}>
      <Text style={style.timer}>{minutos}:{segundos}</Text>
      <Pressable onPress={alternar} style={rodando ? style.buttonStop : style.buttonStart}>
        <Text style={style.textButton}>{rodando ? "Pausar" : "Começar"}</Text>
      </Pressable>
     </View>
     <View style={style.footer}>
      <Text style={style.textFooter}> Curso de react native</Text>
      <Text style={style.textFooter}>2025 - Meu App</Text>
     </View>
    </View>
    
  );
}



const style = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#021123",
    gap: 40
  },

  image:{
    width: 400,
    height: 400,
    resizeMode: "center"
    
  },

  actions:{
    padding: 24,
    backgroundColor: "#14448080",
    width: '80%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#144480",
    gap: 32
  },

  timer:{
    fontSize: 54,
    color: "#FFF",
    fontWeight: "bold",
    textAlign: "center"
  },

  buttonStart:{
    backgroundColor: "#B872FF",
    borderRadius: 32,
    padding: 8
  },

    buttonStop:{
    backgroundColor: "#b63232",
    borderRadius: 32,
    padding: 8
  },

  textButton:{
    textAlign: "center",
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 18
  },

  footer:{
    width: "80%"
  },

  textFooter:{
    textAlign: "center",
    color: "#b0b3b6",
    fontSize: 12.5
  }
})