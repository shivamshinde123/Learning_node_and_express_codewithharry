
import fs from 'fs/promises'

let a = await fs.readFile("shivam.txt")
let b = await fs.writeFile("shivam.txt", "this is new text")
let c = await fs.appendFile("shivam.txt", "this is appended text")

console.log(a.toString())

