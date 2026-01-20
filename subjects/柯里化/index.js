// function add () {
//     const args = [...arguments];

//     const getArgs = function () {
//         args.push(...arguments);
//         return getArgs;
//     }

//     getArgs.toString = function () {
//         console.log(1);
//         return args.reduce((a, b) => a + b, 0);
//     }
//     return getArgs;
// }

// function add(...args) {
//   let sum = args.reduce((a, b) => a + b, 0);

//   function next(...newArgs) {
//     sum += newArgs.reduce((a, b) => a + b, 0);
//     return next;
//   }

//   next.toString = () => sum;
//   return next;
// }


// console.log(add(1, 2) + '2');
const sum = (a, b, c, d) => a + b + c + d;
const curSum = currying(sum);

console.log(curSum(1)(2)(3)(4));

function currying(fn, ...params) {
  const len = fn.length;
  return (...args) => {
    const t = [...params, ...args];
    if (t.length < len) {
      return currying(fn, ...t);
    } else {
      return fn(...t);
    }
  }
}