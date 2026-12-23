function validatePIN (pin) {
  if (pin.length!==4 && pin.length!==6){
    return false;
  }
  for (const item of pin){
    if (Number.isNaN(Number(item)) || item.trim()===""){
        return false;
    }
  }
  return true;
}
