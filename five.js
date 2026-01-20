const PENDING = 'pending';
const RESOLVED = 'fulfilled';
const REJECTED = 'rejected';

class MyPromise {
    #state = PENDING;
    #result = undefined;
    #thenList = [];
    constructor (cb) {
        const resolve = data => {
            this.#changeState(RESOLVED, data);
        }
        const rejected = err => {
            this.#changeState(REJECTED, err);
        }

        try {
            cb(resolve, rejected);
        } catch (error) {
            rejected(error);
        }
    }
    #changeState(state, data) {
        if (this.#state !== PENDING) {
            return;
        }
        this.#state = state;
        this.#result = data;
        this.#run();
    }
    #run() {
        if (this.#state !== PENDING) return;
        
    }
}



new Promise((res) => {
    console.log('开始执行');
    res('我是第一个then');
}).then((data) => {
    console.log(data);
    return 2;
}).then(res => {
    console.log(res);
});;