chrome.devtools.panels.create(
  "~ ~ 🏯 ~ ~蜃楼海市",
  "images/16.png", // 图标可以空着
  "panel.html", // 面板页面
  function (panel) {
    console.log("自定义 DevTools 面板已创建！");
  }
);

const requests = [];

// 监听网络请求
chrome.devtools.network.onRequestFinished.addListener(function (request) {
  const url = request.request.url;
  const method = request.request.method;
  const status = request.response.status;

  request.getContent((body, encoding) => {
    const record = {
      url,
      method,
      status,
      body: body || "（无响应体）",
    };
    requests.push(record);

    // 通知 panel 页面（发送消息）
    if (chrome && chrome.runtime && chrome.runtime.sendMessage) {
      chrome.runtime.sendMessage({ type: "NEW_REQUEST", payload: record });
    } else {
      console.log("chrome.runtime.sendMessage 不存在");
    }
  });
});
