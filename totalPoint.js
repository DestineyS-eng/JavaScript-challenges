function points(games) {
    let total=0;
  for(let score of games){
    if (score[0]>score[2]){
        total+=3;
    }else if (score[0]===score[2]){
        total+=1;
    }else{
        total+=0;
    }
  }
  return total;
}
