function MyPromiseAll (queue) {
    const values = Array.from({length: queue.length});
    let count = 0;
    return new Promise((res, rej) => {
        for (let i = 0; i < queue.length; i++ ) {
            try {
                queue[i]().then(r => {
                    values[i] = r;
                    count++
                    if (count === queue.length) {
                        res(values);
                    }
                }).catch(e => {
                    rej(e); 
                })
            } catch (error) {
               rej(error); 
            }
        }
    })
}


const a = () => {
    return new Promise((res, rej) => {
        setTimeout(() => {
            rej('a');
        }, 1 * 1000);
    }) 
}
const b = () => {
    return new Promise((res, rej) => {
        setTimeout(() => {
            res('b');
        }, 1 * 1000);
    }) 
}

new MyPromiseAll([a, b]).then(res => {
    console.log(res);
}).catch(e => {
    console.log(1)
});