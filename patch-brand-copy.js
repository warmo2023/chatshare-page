const fs = require("fs");

const file = "index.bundle.js";
let source = fs.readFileSync(file, "utf8");

source = source
  .replaceAll('desc:"QUIK起始页的各项设置"', 'desc:"CHATSHARE起始页的各项设置"')
  .replaceAll('desc:"QUIK起始页链接数据"', 'desc:"CHATSHARE起始页链接数据"')
  .replaceAll('desc:"QUIK起始页一言相关配置"', 'desc:"CHATSHARE起始页一言相关配置"')
  .replaceAll('desc:"QUIK起始页插件数据"', 'desc:"CHATSHARE起始页插件数据"')
  .replaceAll('desc:"QUIK起始页背景相关配置"', 'desc:"CHATSHARE起始页背景相关配置"')
  .replaceAll("清除QUIK起始页的所有数据", "清除CHATSHARE起始页的所有数据")
  .replaceAll("还原QUIK起始页的默认设置", "还原CHATSHARE起始页的默认设置")
  .replaceAll('title:"QUIK 1",message:"从 QUIK 1 中导入数据"', 'title:"CHATSHARE 1.0",message:"从 CHATSHARE 1.0 中导入数据"')
  .replaceAll("关于QUIK起始页", "关于CHATSHARE起始页")
  .replaceAll("关于QUIK", "关于CHATSHARE")
  .replaceAll("从QUIK1.x还原", "从CHATSHARE1.0导入")
  .replaceAll("QUIK起始页用户协议与隐私政策", "CHATSHARE起始页用户协议与隐私政策")
  .replaceAll("QUIK起始页简介", "CHATSHARE起始页简介")
  .replaceAll("QUIK起始页（以下简称本产品）是一个由个人开发者（<a href=\"https://siquan001.github.io/\" target=\"_blank\">雨竹upon</a>）编写的一个开源免费的纯前端项目", "CHATSHARE起始页（以下简称本产品）是由<a href=\"https://chatshare.ren\" target=\"_blank\" rel=\"noopener noreferrer\">caicats团队</a>维护的开源免费纯前端项目，基于QUIK起始页开发")
  .replaceAll("与QUIK起始页无关，如出现问题，QUIK起始页不负责任", "与CHATSHARE起始页无关，如出现问题，CHATSHARE起始页不负责任")
  .replaceAll("个性化你的QUIK起始页", "个性化你的CHATSHARE起始页")
  .replaceAll("QUIK起始页提供插件来拓展QUIK起始页的功能", "CHATSHARE起始页提供插件来拓展CHATSHARE起始页的功能")
  .replaceAll("开始使用QUIK起始页吧！", "开始使用CHATSHARE起始页吧！")
  .replaceAll("QUIK问候", "CHATSHARE问候")
  .replaceAll('介绍: QUIK起始页是由前端爱好者<a href="https://siquan001.github.io/?ref=quik" target="_blank">雨竹upon</a>编写的一个简洁、实用的浏览器主页', '介绍: CHATSHARE起始页由<a href="https://chatshare.ren" target="_blank" rel="noopener noreferrer">caicats团队</a>维护，基于QUIK起始页开发')
  .replaceAll("维护，基于QUIK起始页开发", "维护，基于QUIK开发")
  .replaceAll("基于QUIK起始页开发", "基于QUIK开发")
  .replaceAll("感谢这些项目或可爱的人为QUIK起始页提供的支持", "感谢这些项目和贡献者为CHATSHARE起始页提供的支持")
  .replaceAll("反馈: chensiquan2023@qq.com", '官网: <a href="https://chatshare.ren" target="_blank" rel="noopener noreferrer">chatshare.ren</a>')
  .replaceAll("chensiquan2023@qq.com", "chatshare@126.com")
  .replaceAll("感谢以下项目对QUIK的支持", "感谢以下项目对CHATSHARE的支持")
  .replaceAll("感谢以下服务对QUIK的支持", "感谢以下服务对CHATSHARE的支持")
  .replaceAll("感谢所有QUIK用户和支持QUIK的人", "感谢所有CHATSHARE用户和支持CHATSHARE的人")
  .replaceAll("没有你们，就没有现在的QUIK起始页", "没有你们，就没有现在的CHATSHARE起始页")
  .replaceAll("而不是为了QUIK", "而不是为了CHATSHARE")
  .replaceAll("QUIK 2.4.1 - 彩蛋", "CHATSHARE - 彩蛋");

source = source.replace(/<div class="t thanks">感谢这些项目和贡献者为CHATSHARE起始页提供的支持: <a href="javascript:;">点击查看<\/a><\/div>/g, "");
source = source.replace('k.$(".t.thanks a").onclick=()=>{$||I(),setTimeout((()=>{$.open()}),50)},', "");
source = source
  .replaceAll('title:"关于CHATSHARE",click(){w.open()}', 'title:"关于我们",click(){w.open()}')
  .replaceAll('function m(){window.open("https://qm.qq.com/q/6nOculioy4"),a("如果没有跳转至QQ，点击确定复制群号：971915865",(e=>{e&&c.copyText("971915865")}))}', 'function m(){window.open("https://fcai.me/qqqun","_blank")}')
  .replaceAll('title:"浏览器扩展",click(){l("浏览器扩展尚处于测试中，只支持chromium内核的浏览器（chrome,edge,360浏览器等），暂未上传至扩展商店，请下载crx后手动安装。",(function(){-1!=location.href.indexOf("quik.42web.io")?window.open("/intro/#h"):window.open("/#h")}))}', 'title:"浏览器扩展",click(){window.open("https://fcai.me/tuozhan","_blank")}');

fs.writeFileSync(file, source);

const indexFile = "index.html";
let index = fs.readFileSync(indexFile, "utf8");
index = index.replace(/<script>window\.addEventListener\("error"[\s\S]*?<\/script><script src="\.\/assets\/localforage\.js"><\/script>/, '<script src="./assets/localforage.js"></script>');
index = index.replace(
  '<text x="380" y="91" text-anchor="middle">CHATSHARE</text>',
  '<text class="chat-word" x="380" y="91" text-anchor="end">CHAT</text><text class="share-word" x="380" y="91" text-anchor="start">SHARE</text>',
);
index = index.replace('<span class="chatshare-corner-title">CHATSHARE起始页</span>', "");
index = index.replace(
  'if("serviceWorker" in navigator&&!window.isExtNative){navigator.serviceWorker.register("./sw.js",{scope:"./"})}',
  'if(location.protocol!=="file:"&&"serviceWorker" in navigator&&!window.isExtNative){navigator.serviceWorker.register("./sw.js",{scope:"./"})}',
);
fs.writeFileSync(indexFile, index);
