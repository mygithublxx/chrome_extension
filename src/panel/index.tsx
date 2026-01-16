import { Button } from "antd";
import { useEffect } from "react";

const Panel = () => {
  useEffect(() => {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "NEW_REQUEST") {
        const { method, status, url, body } = message.payload;
      }
    });
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">
        Mock 插件
        <span className="text-sm font-normal ml-1">{__APP_VERSION__}</span>
      </h1>
      <Button type="primary">点击 Mock</Button>
    </div>
  );
};

export default Panel;
