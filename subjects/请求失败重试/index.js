const ajax = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // reject('接口500');
            resolve('你好');
        }, 1 * 1000)
    });
};

const requestTry = (ajax, retryTime, outTime) => {
    let timer;
    const retry = (resolve, reject, retryTime) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            ajax().then(res => {
                resolve(res);
            }).catch(err => {
                if (retryTime > 0) {
                    console.log('失败了，重试中...', retryTime);
                    retry(resolve, reject, --retryTime);
                } else {
                    reject(err);
                }
            })
        }, outTime);
    }

    return new Promise(async (resolve, reject) => {
        try {
            const res = await ajax();
            resolve(res);
        } catch (error) {
            retryTime > 0 ? retry(resolve, reject, retryTime) : void 0;
        }
    })
}

// 乐信圣文
const request = requestTry(ajax, 3, 1 * 1000);
request.then(res => {
    console.log(res);
}).catch(err => {
    console.log(err);
});