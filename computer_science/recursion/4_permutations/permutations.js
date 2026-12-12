const permutations = function (array) {
    if (array.length == 0) return [[]]
    
    const returnArr = []

    array.forEach((item, index) => {
        const splittedArray = [...array]
        splittedArray.splice(index, 1);

        permutations(splittedArray).map(subArray => {
            subArray.unshift(item)

            returnArr.push(subArray)
        });
    })

    return returnArr
};

// Do not edit below this line
module.exports = permutations;
