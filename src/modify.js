const uppercaseAll = (...words) => {
  let arr = []
  for (const str in words) {
    arr.push(words[str].toUpperCase())
  }
  return arr

};


const destructureCoordinates = (coordinates) => {
  let x, y
  [x, y] = [coordinates[0], coordinates[1]]
  return `X is: ${x}, Y is: ${y}`; // no touching this line!
};

module.exports = {
  uppercaseAll,
  destructureCoordinates,
};
