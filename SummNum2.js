function getSum(n, x){
    let total=0;
    let List=[n,x].sort((a,b) => a-b);
    for(i=List[0]; i<=List[1]; i++){
        total+=i
    }
    return total
}
