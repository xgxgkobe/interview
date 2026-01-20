const debounce = (fn, delay) => {
    let timer = null;
    return (...args) => {
        const context = this;
        if (timer) {
            clearTimeout(timer);
        }
        timer = setTimeout(() => {
            fn.apply(context, args);
        }, delay);
    }
};

function throttle(func, delay) {
    let lastTime = Date.now(); // 记录上次执行的时间

    return function (...args) {
        const context = this; // 保存当前的 this 上下文
        const now = Date.now(); // 获取当前时间

        // 如果距离上次执行的时间超过了 delay，则执行函数
        if (now - lastTime >= delay) {
            func.apply(context, args); // 执行事件处理函数
            lastTime = now; // 更新上次执行的时间
        }
    };
}
