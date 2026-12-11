const factorial = function(integer) {
    if (typeof integer != "number" || Math.round(integer) != integer || integer < 0) {
        return
    } else if (integer === 0) {
        return 1
    } else {
        return integer * factorial(integer - 1)
    }
};

// Do not edit below this line
module.exports = factorial;