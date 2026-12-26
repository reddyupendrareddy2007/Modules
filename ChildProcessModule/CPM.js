const cPM=require('child_process');
//cPM.execSync("calc");
//cPM.execSync("start chrome");
//cPM.execSync("start chrome https://www.scaler.com/topics/");
console.log(cPM.execSync("node Modules/ChildProcessModule/test.js").toString());