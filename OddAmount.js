function findOdd(A) {
    const dic={};
    for(num of A){
        dic[num]= (dic[num] || 0)+1;
    }for (num of A){
        if (dic[num]%2!=0){
            return num
    }
}
}
