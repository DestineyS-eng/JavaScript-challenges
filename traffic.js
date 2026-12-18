function updateLight(current) {
    let final=current.toLowerCase();
    const light=["green","yellow","red"];
    let num=light.indexOf(final);
    if (num===-1){
        return (`${final} is not a traffic light colour`)
    }
    return light[num+1] || light[0];
}

console.log(updateLight("RED"));
