const pascal = function (row) {
    if (row === 1) return [1]
    
    const returnedArr = []
    const previusRow = [].concat(0, pascal(row - 1), 0)

    previusRow.forEach((number, index) => {
        if (index === 0) return

        const previusNumber = previusRow[index - 1]
        returnedArr.push(previusNumber + number)
    })

    return returnedArr
};

// Do not edit below this line
module.exports = pascal;
