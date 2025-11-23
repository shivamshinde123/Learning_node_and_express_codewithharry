import path from 'path'


let myPath = "D:\\WPI Things\\Learning FullStack Development\\Learning_node_and_express_codewithharry\\working_with_files\\shivam.txt"

// getting the extension from the file path
console.log(path.extname(myPath))

// getting the directory name
console.log(path.dirname(myPath))

// getting the filename
console.log(path.basename(myPath))

// joining the path
console.log(path.join("C", "user", "shivam", "shivam.txt"))
