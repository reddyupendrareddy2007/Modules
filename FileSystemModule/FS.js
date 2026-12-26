const fs=require('fs');

//reading a file
let filecontent=fs.readFileSync('f1.txt');
console.log('the filecontent of First File ->'+filecontent);

//writing a file
fs.writeFileSync('f2.txt','hi i have been again written by methods');
console.log('writing a file 2');

//appending a file
fs.appendFileSync('f3.txt','i have been updated');
console.log('content has been appended in file 3');

//deleting a file
// fs.unlinkSync('f4.txt');
// console.log('successfully file 4 is deleted');

//creating a file and writing
fs.writeFileSync('f5.txt','hi i have been again written by methods');
console.log('writing a file 5');


//Directories

//create directory
//fs.mkdirSync('myDirectory');

//check what is inside directory
let folderPath='C:\\Users\\reddy\\OneDrive\\Desktop\\WEB DEVELOPMENT\\Scaler NodeJs\\Modules\\FileSystemModule\\myDirectory'
let content=fs.readdirSync(folderPath);
console.log(content);

//if directory or file exists or not
let doesExist=fs.existsSync('myDirectory');
console.log(doesExist);
let doesExist2=fs.existsSync('f1.txt');
console.log(doesExist2);

//delete a directory
fs.mkdirSync('deleting');
fs.rmdirSync('deleting');
console.log('successfully deleted dir');