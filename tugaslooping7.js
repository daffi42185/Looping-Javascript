const prompt = require('prompt-sync')({sigint: true})

let rawr = 0
for (let i = 1; i <= 5; i += 2) {
    rawr += i
}
console.log("1+3+5 = " + rawr)