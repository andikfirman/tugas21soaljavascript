// soal2 . js
// Nama: Andik Firmansyah
// Tanggal: 11 mei 2026
// Kelas: x pplg 2025

const prompt = require("prompt-sync")({ sigint: true })
let judul, penerbit, jumlah, Tanggal
judul = parseInt(prompt(`Judul Buku : `))
penerbit = parseInt(prompt(`Penerbit : `))
jumlah = parseInt(prompt(`jumlah Buku : `))
Tanggal = parseInt(prompt(`Tanggal Pembelian : `))

console.log(`Judul Buka :${judul}`)
console.log(`Penerbit   :${penerbit}`)
console.log(`Jumlah Buku:${jumlah}`)
console.log(`Tanggal Pembelian :${Tanggal}`)