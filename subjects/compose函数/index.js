let middleware = []
middleware.push((next) => {
 console.log(1)
 next()
 console.log(1.1)
})
middleware.push((next) => {
 console.log(2)
 next()
 console.log(2.1)
})
middleware.push((next) => {
 console.log(3)
 next()
 console.log(3.1)
})
let fn = compose(middleware)
// 1 2 3 3.1 2.1 1.1
fn();

function compose (fns) {
    return () => {
        dispatch(0);

        function dispatch(index) {
            if (!fns[index]) {
                return;
            }
            fns[index](() => {
                dispatch(index + 1)
            });
        }
    }
}







function compose1(middleware) {
  return function() {
    // 从第一个中间件开始执行
    return dispatch(0);
    function dispatch(i) {
      // 获取当前中间件
      const fn = middleware[i];
      // 如果所有中间件都执行完毕，返回一个空的 Promise
      if (!fn) {
        return;
      }
      try {
        return fn(function next() {
            return dispatch(i + 1);
        })
      } catch (err) {
        return Promise.reject(err);
      }
    }
  };
}