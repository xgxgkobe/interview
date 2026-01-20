// 发布订阅者模式

class EventEmit {
    constructor () {
        this.handlers = {};
    }

    on (name, cb) {
        if (this.handlers[name]) {
            this.handlers[name].push(cb);
        } else {
            this.handlers[name] = [cb];
        }
    }
    
    emit (name, ...args) {
        const cbs = this.handlers[name].slice() || [];
        cbs.forEach(cb => {
            cb(...args);
        });
    }

    off (name, cb) {
        const cbs = this.handlers[name]|| [];
        const index = cbs.indexof(cb);
        if (index !== -1) {
            this.handlers[name].splice(index, 1);
        }
    }

    once (name, cb) {
        const currying = (...args) => {
            cb(...args);
            this.off(name, cb);
        }
        this.on(name, currying);
    }
}