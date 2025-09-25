let S_Marks = "100";

M = Number(S_Marks);

switch(true){
    case 100>=M && M>=90:
        console.log("The grade is A");
        break;
        case 89>=M && M>=75:
            console.log("The grade is B");
            break;
            case 74>=M && M>=50:
                console.log("The grade is C");
                break;
                case M<=49:
                    console.log("Fail");
                    break;
                    default:
                        console.log("Invalid");
}