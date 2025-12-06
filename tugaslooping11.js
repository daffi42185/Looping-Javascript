const prompt = require('prompt-sync')({sigint: true})

let e = ""
for (let d = 1; d <= 5; d++) {
    e += "#"
}
console.log(e)