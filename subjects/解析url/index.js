const u = 'https://kaidian.baidu.com/mallplat/mallproduct/product/productManager/productEdit/88712455624?productType=0&payType=1&categoryPath=22285_22303&ecn=%E8%A1%AC%E8%A1%AB&spuState=4&onlineSpuState=4&shopStatus=1&depositType=2&depositTypeNew=2&switchVersion=true&qualityScore=productList&spuId=88712455624';
const url = new URL(u);
console.log(url);
console.log({
      href: url.href,
      protocol: url.protocol.replace(':', ''), // 去掉冒号
      hostname: url.hostname,
      port: url.port,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      origin: url.origin,
      host: url.host,
      // 解析查询参数
      queryParams: Object.fromEntries(url.searchParams.entries())
    });