const prompt = require('prompt-sync')({sigint: true})

for (let i = 1; i <= 5; i++) {
    let e = ""
    for (let d = i; d <= 5; d++) 
        e += "*"
    console.log(e)
} 