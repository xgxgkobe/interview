// const eventBus = new MyEventBus();
// eventBus.on('click', () => {console.log('onclick')});
// eventBus.emit('click');
// eventBus.off('click');

class MyEventBus {

    constructor () {
        this.events = {};
    }

    on (name, callback) {
        if (!this.events[name]) {
            this.events[name] = [];
        }
         this.events[name].push(callback);
    }

    emit (name) {
        if (this.events[name]) {
            this.events[name].forEach(callback => callback());
        }
    }

    off (name, callback) {
        if (this.events[name]) {
            const index = this.events[name].findIndex(callbackItem => callbackItem === callback);
            this.events[name].splice(index, 1);
        }
    }
}

const click1 = () => {console.log('onclick1')};

const eventBus = new MyEventBus();
eventBus.on('click', click1);
eventBus.on('click', () => {console.log('onclick2')});
eventBus.on('click', () => {console.log('onclick3')});
eventBus.on('hover', () => {console.log('onhover')});
eventBus.emit('click');
console.log('-----');
eventBus.off('click', click1);
eventBus.emit('click');
// eventBus.off('click');