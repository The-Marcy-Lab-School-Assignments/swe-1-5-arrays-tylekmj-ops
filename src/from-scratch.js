const addToFrontOrBack = (arr, value, isFront) => {
  if (isFront == true) {
    arr.push(value)
  } else {
    arr.unshift(value)
  }
};

const reverseString = (string) => {
  revstr = ""
  for (let i = string.length - 1; i >= 0; i--) {
    revstr += string[i]
  }
  return revstr
};

const newArrayFullOf = (value, numOfValue) => {
  let arr = []
  for (i = 0; i <= numOfValue; i++) {
    arr.push(value)
  }
  return arr
};



const insertIntoMiddle = (arr, value) => {
  let middle = Math.ceil(arr.length / 2)

  arr[middle] = value
};

const deleteFromMiddle = () => {
  let middle = Math.ceil(arr.length / 2)

  arr.splice(middle, 1)
};

const isRightIndex = (arr, value, index) => {
  let included;
  for(let i = 0; i < arr.length; i++) {
    if (arr[i] == value) {
      included = true
    } else {
      included = false
    }
  }
  return included
};

const roundAllNumsDown = (arr) => {
  let newarr = []

  for (let i = 0; i < arr.length; i++){
    newarr.push(Math.floor(arr[i]))
  }
  return newarr
};

const getAllYCoordinates = (arrOfCoords) => {
  let newarr = []

  for(let i = 0; i < arrOfCoords.length; i++) {
    newarr.push(arr[i][1])
  }
  console.log(newarr)
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
