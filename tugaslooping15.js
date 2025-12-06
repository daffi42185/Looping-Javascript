const prompt = require('prompt-sync')({sigint: true})

let tinggi15 = 5
for (let i = 1; i <= tinggi15; i++){
    let spasi = " ".repeat(tinggi15 - i)
    let bintang = "*".repeat(2 * i - 1)
    console.log(spasi + bintang);
}