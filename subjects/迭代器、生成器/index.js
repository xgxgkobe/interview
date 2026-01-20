
const createIterator = (start, end) => {
    let cur = start;
    return {
        next() {
            if (cur < end) {
                return {
                    value: cur++,
                    done: false,
                }
            } else {
                return {
                    value: undefined,
                    done: true,
                }
            }
        }
    }
}

const iterator = createIterator(1, 5);

const myIterable = {
    [Symbol.iterator]() {
        let current = 1;
        const end = 5;

        return {
            next() {
                if (current <= end) {
                    return { value: current++, done: false };
                } else {
                    return { value: undefined, done: true };
                }
            }
        };
    }
};

// function* foo(x) {
//   let y = 2 * (yield (x + 1))
//   console.log(y);
//   let z = yield (y / 3)
//   return (x + y + z)
// }
// let it = foo(5)
// console.log(it.next())   // => {value: 6, done: false}
// console.log(it.next(12)) // => {value: 8, done: false}
// console.log(it.next(13)) // => {value: 42, done: true}

// // 生成器
// const myGenerator = function* (start, end) {
//     for (let i = start; i <= end; i++) {
//         yield i;;
//     }
// }

// const gen = myGenerator(1, 5);

// for (let i of gen) {
//     console.log(i);
// }

// function* foo() {
//   console.log("函数开始执行~")

//   const value1 = 100
//   console.log("第一段代码:", value1)
//   yield 1

//   const value2 = 200
//   console.log("第二段代码:", value2)
//   yield

//   const value3 = 300
//   console.log("第三段代码:", value3)
//   yield

//   console.log("函数执行结束~")
//   return "123"
// }

// // generator本质上是一个特殊的iterator
// const generator = foo()
// console.log("返回值1:", generator.next())
// console.log("返回值2:", generator.next())
// console.log("返回值3:", generator.next())
// console.log("返回值3:", generator.next())
