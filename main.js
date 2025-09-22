let meta = 10;
let jugador1 = 0;
let jugador2 = 0;
while (jugador1 < meta && jugador2 < meta) {
  jugador1 ++;
  jugador2 ++;
  console.log("CatRun");
  console.log("Meta: "+ meta + "pasos\n");
  console.log("Jugador 1: " + jugador1 + "pasos");
  console.log("Jugador2: " + jugador2 + "pasos");
    console.log("\n---------------------");
}
if (jugador1 >= meta && jugador2 >= meta) {
  console.log("Empate");
} else if (jugador1 >= meta) {
  console.log("Jugador 1 gana!");
} else {
  console.log("Jugador 2 gana!");
}