//Double equal (==) vs triple equal (===), implicit conversion

//double equal (==) does implicit type conversion before comparison
console.log(5 == '5'); // Output: true (because '5' is converted to 5)
console.log(0 == false); // Output: true (because false is converted to 0)
console.log(null == undefined); // Output: true (because null and undefined are considered equal in non-strict comparison)

//triple equal (===) does not perform type conversion, it checks for both value and type
console.log(5 === '5'); // Output: false (different types)
console.log(0 === false); // Output: false (different types)
console.log(null === undefined); // Output: false (different types)

// It's generally recommended to use triple equal (===) to avoid unexpected results due to implicit type conversion.

