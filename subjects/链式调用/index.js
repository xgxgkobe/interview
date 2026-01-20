// 解法其实就是将所有的任务异步化，然后存到一个任务队列里
function Person () {
    this.queue = [];
}

Person.prototype.eat = function (arg) {
    this.queue.push(() => {
        return new Promise(res => {
            console.log(arg);
            res();
        })
    });
    return this;
}

Person.prototype.sleep = function (time, arg) {
    this.queue.push(() => {
        return new Promise(res => {
            console.log(arg);
            setTimeout(() => {
                res();
            }, time * 1000);
        })
    });
    return this;
}

Person.prototype.run = function() {
    if (this.queue.length === 0) {
        return;
    }
    const task = this.queue.shift();
    task().then(() => {
        this.run();
    })
}

const person = new Person();
person.eat('八点了起床吃饭').sleep(4, '12点了睡个午觉').eat('开始下午茶啦').sleep(3, '小咪会').eat('吃晚饭了').run();
