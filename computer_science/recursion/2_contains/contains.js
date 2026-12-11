const contains = function(obj, value) {
  const foundArr = Object.values(obj).map(objValue => {
    if (
      typeof value == "number" && isNaN(value) && isNaN(objValue)
      || objValue === value) {
      return true
    }

    if (objValue && typeof objValue === "object") {
      return contains(objValue, value)
    }
    
  })

  if (foundArr.includes(true)) {
    return true
  }

  return false
};
  
// Do not edit below this line
module.exports = contains;
