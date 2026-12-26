let figlet=require('figlet');

figlet("REDDY UPENDRA REDDY",function(err,data){
    if(err){
        console.dir(err);
        return;
    }
    console.log(data);
})