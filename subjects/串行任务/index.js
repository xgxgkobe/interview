/**
 * 
实现createAsyncQueue函数，使异步任务按顺序执行。一个任务执行完后再执行第二个任务。每个任务是一个函数，返回值是 Promise。
const queue = createAsyncQueue()
queue.addTask(() => delay(100).then(() => console.log(1)))
queue.addTask(() => delay(50).then(() => console.log(2)))
queue.addTask(() => delay(70).then(() => console.log(3)))
// 程序执行完是 220ms
// 输出顺序始终为 1 -> 2 -> 3（无视实际延迟时间）
const delay = (timeout) => new Promise(resolve => setTimeout(() => resolve(), timeout));
 */
const delay = (timeout) => new Promise(resolve => setTimeout(() => resolve(), timeout));
class AsyncQueue {
    constructor () {
        this.queue = [];
        this.hasAdd = false;
    }
    addTask(cb) {
        this.queue.push(() => {
            return new Promise(res => {
                cb().then(() => {
                    res();
                }).catch(e => {
                    console.log(e);
                })
            })
        });
        if (this.hasAdd === false) {
            this.hasAdd = true;
            this.#run();
        }
    }
    #run () {
        if (this.queue.length === 0) {
            this.hasAdd = false;
            return;
        }
        const fn = this.queue.shift();
        fn().then(() => {
            this.#run();
        })
    }
}
const queue = new AsyncQueue();
queue.addTask(() => delay(10000).then(() => console.log(1)))
queue.addTask(() => delay(50).then(() => console.log(2)))
queue.addTask(() => delay(70).then(() => console.log(3)))