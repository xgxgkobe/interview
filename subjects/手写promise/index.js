const PENDING = 'pending';
const RESOLVED = 'fulfilled';
const REJECTED = 'rejected';


class MyPromise {
    #state = PENDING;
    #result = undefined;
    #thenList = [];
    constructor(callback) {
        const resolve = (data) => {
            this.#chaneState(RESOLVED, data);
        };
        const reject = (err) => {
            this.#chaneState(REJECTED, err);
        }
        try {
            callback(resolve, reject);
        } catch (error) {
            reject(error);
        }
    }
    #chaneState (state, data) {
        if (this.#state !== PENDING) {
            return;
        }
        this.#state = state;
        this.#result = data;
        this.#run();
    }

    #handleCallback (callback, resolve, reject) {
        if (typeof callback !== 'function') {
            queueMicrotask(() => {
                // 状态穿透
                if (this.#state === RESOLVED) {
                    resolve(this.#result);
                } else {
                    reject(this.#result);
                }
            })
            return;
        }
        queueMicrotask(() => {
            try {
                resolve(callback(this.#result));
            } catch (error) {
                reject(error);
            }
        })

    }

    #run () {
        if (this.#state === PENDING) return;
        while(this.#thenList.length) {
            const {onResolved, onRejected, res, rej} = this.#thenList.shift();
            if (this.#state === RESOLVED) {
                this.#handleCallback(onResolved, res, rej);
            } else {
                this.#handleCallback(onRejected, res, rej);
            }
        }
    }
    
    then(onResolved, onRejected) {
        return new MyPromise((res, rej) => {
            this.#thenList.push({
                onResolved,
                onRejected,
                res,
                rej,
            })
            this.#run();
        })
    }
}

new MyPromise((res, rej) => {
    res(1);
}).then(10).then(res => {
    console.log(res);
    // a.a();
    return '11'
}, rej => {
    console.log('err', rej);
}).then(res => {
    console.log(res, '00');
}, rej => {
    console.log('shibail', rej);
})