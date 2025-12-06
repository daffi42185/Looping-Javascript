const prompt = require('prompt-sync')({sigint: true})

let tinggi15 = 5
for (let i = 1; i<= tinggi15; i++){
    let baris = ""
    
    for(let j = tinggi15; j > i; j--){
        baris += " "
    }
    for(let k = 1; k <= (2 * i - 1); k++){
        baris += "*"
    }
    console.log(baris)
}

tinggi15 = 5

for(let i = tinggi15; i >= 1; i--){
    let baris = ""

    for(let j = tinggi15; j > i; j--){
        baris += " "
    }
    for(let k = 1; k <= (2 * i - 1); k++){
        baris += "*"
    }
    console.log(baris)
}
