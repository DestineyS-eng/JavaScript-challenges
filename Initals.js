function abbrevName(name){
    let name1=name.toUpperCase().replace(" ",",").split(",");
    return name1[0][0]+"."+name1[1][0];
}
