const ajax = () => {
    return new Promise(res => {
        // setTimeout(() => {
        //     res();
        // }, Math.random() * 1000);
        fetch('https://www.baidu.com', {
            method: 'POST', // 或者 'GET', 'PUT', 'DELETE' 等
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded' // 对于表单提交，通常使用这个Content-Type
            },
        }).then(res => {
            // console.log(res.json());
        }).catch(e => {
            // console.log(e);
            res();
        })
    });
}

const queue = [ajax,ajax,ajax,ajax,ajax,ajax,ajax,ajax,ajax];


function requestQueue (maxNum) {
    let idIndex = maxNum;
    const res = Array.from({length: queue.length}, () => 0);
    const start = (index) => {
        if (queue.length === 0 ) {
            return;
        }
        const req = queue.shift();
        req().then(() => {
            console.log(`第${index}个请求成功了！`);
            idIndex++;
            start(idIndex);
            res[index] = [index];
        });
    }
    for(let i = 1; i <= maxNum; i++) {
        start(i);
    }
    console.log(res);
}

requestQueue(3);