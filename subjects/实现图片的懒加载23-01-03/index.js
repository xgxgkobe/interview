// 注意：querySelectorAll 值为伪数组利用扩展运算符转为真数组
const images = [...document.querySelectorAll('img')];

// 可视区域判断函数
function isVisible(img) {
    const imgRect = img.getBoundingClientRect();
    return imgRect.top < document.documentElement.clientHeight;
}

const lazyLoad = () => {
    for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const visible = isVisible(item);
          if (visible) {
            // 将元素的自定义属性 data-src 赋值给元素的 src 属性 
            // dataset.src 此为元素的自定义属性 data-src
            if (item.src !== item.dataset.src) {
                item.src = item.dataset.src // 等价于：img.setAttribute('src', img.getAttribute('data-src'))
            }
          }
        }
};
lazyLoad();

window.addEventListener('scroll', _.throttle(lazyLoad, 500))
