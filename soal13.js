const prompt = require("prompt-sync")({ sigint: true })
let harga, pajak, fee, total
harga = parseInt(prompt(`Harga makanan: `))
pajak = 0.10 * harga;
fee = 0.05 * harga;
total = harga + pajak + fee;

console.log(`Harga makanan :${harga}`)
console.log(`pajak (10%)   :${pajak}`)
console.log(`fee (5%)      :${fee}`)
console.log(`harga bayar   :${total}`)