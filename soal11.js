const prompt = require("prompt-sync")({ sigint: true })
let TKJ1, TKJ2, RPL1, RPL2

TKJ1 = parseInt(prompt(`X TKJ 1 = `))
TKJ2 = parseInt(prompt(`X TKJ 2 = `))
RPL1 = parseInt(prompt(`X RPL 1 = `))
RPL2 = parseInt(prompt(`X RPL 2 = `))

total = TKJ1 + TKJ2 + RPL1 + RPL2

console.log(`Total semua siswa : ${total}`)