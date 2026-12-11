const totalIntegers = function(obj, total=0) {
    if (typeof obj !== 'object') return

    Object.values(obj).map(item => {
        if (Number.isInteger(item)) {
            total++;
        } else if (item && typeof item === "object") {
            total = totalIntegers(item, total);
        }
    })

    return total
};
  
// Do not edit below this line
module.exports = totalIntegers;
