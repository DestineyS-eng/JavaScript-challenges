function solution(str, ending){
    let A=str.split("").reverse().join("")
    let B=ending.split("").reverse().join("")
    let C=""
    for(i=0; i<=B.length-1; i++){
        C+=A[i];
    }
    if (C===B){
        return true;
    }
    else{
        return false;
    }
}
