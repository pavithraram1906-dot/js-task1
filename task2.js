let X = "20";

x = Number(X);

if(x%2==0){
    console.log("Even")
}
else{
    console.log("Odd")
}

let day = 8;
 
switch(true){
    case 1>=day || day<=5:
        console.log("its a week day");
        break;
        case day==5 || day == 6 || day == 7:
            console.log("its a weekend");
            break;
            default:
                console.log("invalid");
}