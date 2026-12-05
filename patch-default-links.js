const fs = require("fs");

const path = "index.bundle.js";
let source = fs.readFileSync(path, "utf8");
const original = 'var u=[{title:"百度翻译",url:"https://fanyi.baidu.com/"},{title:"哔哩哔哩",url:"https://www.bilibili.com/"},{title:"知乎",url:"https://www.zhihu.com/"},{title:"网易云音乐",url:"https://music.163.com/"},{title:"Github",url:"https://github.com/"}]';
const replacement = 'var u=[{title:"登录使用",url:"https://fcai.me/jiance",icon:"./assets/chatshare-login.jpg"},{title:"ChatShare使用教程",url:"https://doc-chatshare.apifox.cn",icon:"./assets/chatshare-tutorial.jpg"},{title:"ChatShare激活码",url:"https://chatshare.ren",icon:"./assets/chatshare-code.jpg"},{title:"API使用",url:"https://gaccode.apifox.cn",icon:"./assets/chatshare-api.png"}]';

if (source.includes(original)) {
  source = source.replace(original, replacement);
} else if (!source.includes('title:"登录使用",url:"https://fcai.me/jiance"')) {
  throw new Error("Default link array not found");
}
fs.writeFileSync(path, source);
