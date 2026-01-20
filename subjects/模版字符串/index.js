let str = '你好我是${name}，我的年龄是${age}岁。'
// // let t = /\${([^}]+)}/g
// function renderTemplate(template, data) {
//     return template.replace(/\$\{([^}]+)\}/g, (match, key) => {
//         console.log(match);
//         console.log(key);
//         return data[key];
//     });
// }

// console.log(renderTemplate(str, { name: '小明', age: 18 }));

function renderTemplate(template, data) {
  return template.replace(/\$\{([^}]+)\}/g, (match, expression) => {
    try {
        console.log(data);
        console.log(expression);
      // 使用 Function 构造函数动态执行表达式
      return new Function('user', `return ${expression}`)(data.user);
    } catch (e) {
      console.error('Error evaluating expression:', e);
      return '';
    }
  });
}

// 示例用法
const template = 'Hello, ${user.name}! Next year you will be ${user.age + 1}.';
const data = {user: {name: 'John', age: 30}};

const result = renderTemplate(template, data);
console.log(result); // 输出: Hello, John! Next year you will be 31.