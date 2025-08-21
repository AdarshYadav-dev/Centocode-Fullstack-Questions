// closures kya hote hai ek exmaple ke sath batao

// inner fucntion outer function ke variable ko acces kar skta hai this is a closures

// ex:-

function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log("count is :", count);
  };
}

let counter = outer();
counter();
counter();
counter();
counter();
