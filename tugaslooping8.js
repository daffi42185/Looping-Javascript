const prompt = require('prompt-sync')({sigint: true})

let biji = 0 
let i = 2
while (i <= 10) {
    biji += i
    i += 2
}
console.log("2+4+6+8+10 = " + biji)