function correct(string)
{   let Word="";
    for(let letter of string){
    if (letter=="5"){
        Word+="S";
    }else if (letter=="0"){
        Word+="O";
    }else if (letter=="1"){
        Word+="I";
    }else{
        Word+=letter;
    }}
return Word;

}

console.log(correct("5n0w"))
