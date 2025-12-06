const promtp = require ('prompt-sync')({sigint: true})

let e = ""
for (let d = 1; d <= 5; d++){
    e += "*"
}
console.log(e)
for (let i = 1; i <= 5; i++){
    let e = ""
    for (let d = i; d <= 5; d++)
        e += "*"
    console.log(e)
}
