const prompt = require("prompt-sync")({ sigint: true })
let nilai
nilai = parseInt(prompt(`Masukkan nilai anda : `))

if (nilai >=`100`){
    console.log(`Nilai Kamu Sempurna`)
} else if(nilai <=`100`){
    console.log(`Nilai Kamu Kurang Sempurna`)
}