function isPalindrome(x) {
  let a=x.toLowerCase();
  let r=x.split("").reverse().join("").toLowerCase();
  if(a==r){
    return true;
  }
  return false;
}
