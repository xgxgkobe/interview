const a = new Promise((res, rej) => {
    setTimeout(() => {
    
    }, 1 *1000)
})
let list = [];
for (let i = 1; i < 4; i++) {
    list.push(new Promise((res, rej) => {
        setTimeout(() => {
            i % 2 === 0 ? res('踩雷了') : res(i)
        }, i *1000)
    }));
}

Promise.race(list).then(res => {
    console.log(res);
}).catch(e => {
    console.log(e);
})