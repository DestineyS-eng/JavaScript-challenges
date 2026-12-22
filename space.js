function enough(cap, on, wait) {
    let total=(cap-on)-wait
    if (total>=0){
        return 0;
    }
    else{
        return total-(total*2)
    }
}
