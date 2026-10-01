function makeFunc() {
  const name = "Mozilla";
  function displayName() {
    console.log(name); // outer function mai jo bhi declare kiya hai use hum inner fun mai acces kr sakte hai
  }
  return displayName;
}

const myFunc = makeFunc();
myFunc();