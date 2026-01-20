// runner('小明').eat('吃饭了').eat('今天吃水饺').timer(1000).food('吃点饭后水果吧');

class Queue {
    constructor (name) {
        console.log(name);
        this.queue = [];
        setTimeout(() => {
            this.resolve();
        })
    }

    eat (value) {
        const print = () => {
            console.log(value);
            this.resolve();
        }
       this.queue.push(print); 
       return this;
    }

    food (value) {
        const print = () => {
            console.log(value);
            this.resolve();
        }
       this.queue.push(print); 
       return this;
    }

    resolve () {
        const cb = this.queue.shift();
        cb && cb();
    }

    timer (time) {
        const print = () => {
            setTimeout(() => {
                console.log(`暂停了${time}ms`);
                this.resolve();
            }, time)
        }
        this.queue.push(print);
        return this;
    }
}

function runner (name) {
    return new Queue(name);
}

runner('小明').eat('吃饭了').eat('今天吃水饺').timer(1000).food('吃点饭后水果吧').timer(2000).eat('吃完了');