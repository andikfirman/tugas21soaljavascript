const prompt = require("prompt-sync")({ sigint: true})
let jariJari, luasPermukaan, volume
const phi = 3.14
jariJari = parseInt(prompt('jariJari : '))
volume = ( 4 / 3 ) * phi * jariJari ** 3
luasPermukaan = 4 * phi * jariJari ** 2

console.log(`volume : ${volume.toFixed(2)} cm3`)
console.log(`luasPermukaan : ${luasPermukaan} cm2`)