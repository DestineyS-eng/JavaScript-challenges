function updateLight(current) {
    const light=["green","yellow","red"];
    let num=light.indexOf(current);
    return light[num+1] || light[0];
}
