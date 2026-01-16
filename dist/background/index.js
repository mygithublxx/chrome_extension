/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/*!*********************************!*\
  !*** ./src/background/index.ts ***!
  \*********************************/

console.log("background");
// 监听 storage 变化，通知 content 脚本刷新规则
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === "local" && changes.chrome_extensions_mock_urls) {
        // 域名配置变化时重新注入脚本
        chrome.tabs.query({}).then((tabs) => {
            tabs.forEach((tab) => {
                if (tab.id && tab.url?.startsWith("http")) {
                    chrome.tabs.reload(tab.id);
                }
            });
        });
    }
});

/******/ })()
;
//# sourceMappingURL=index.js.map