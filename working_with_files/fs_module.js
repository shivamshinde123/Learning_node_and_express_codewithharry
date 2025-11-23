
const fs = require("fs")

console.log("starting")
// fs.writeFileSync("shivam.txt", "Shivam is a good boy")  // this is synchronous function 

fs.writeFile("shivam2.text", "shivam is a good boy", () => {  // this is a asynchronous function
    console.log("file is created")
})

fs.appendFile("harry.txt", "this is a new text", () => { // this is a asynchronous function
    console.log("file is appended")
})

console.log("ending")

// fs module is prone to the callback hell. So to avoid this, we will use something called fs/promises module



