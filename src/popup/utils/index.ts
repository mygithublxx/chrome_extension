import { v4 as uuidv4 } from "uuid";

/**
 * 初始化的响应JSON
 */
export const initResponseJson = `{
  "code": "00000",
  "data": [],
  "message": "成功"
}
`;

/**
 * 初始化的响应函数
 */
export const initResponseFunction = `/**
 * @param url - 请求的完整 URL
 * @param body - POST 请求的 body（JSON 对象），GET 请求为 undefined
 * @param params - 路径参数匹配到的参数，如 { id: "123", status: "active" }
 */
function mockHandler(url, body, params) {
  return {code: "00000", data: [], message: "成功"}
}
`;

/**
 * 请求类型
 */
export const urlTypeOptions = [
  {
    label: "精确",
    value: "equal",
  },
  {
    label: "路径参数",
    value: "pathParams",
    tooltip: "支持 {param} 占位符，如 /api/users/{id}",
  },
];

/**
 * 响应类型
 */
export const responseTypeOptions = [
  {
    label: "JSON",
    value: "json",
  },
  {
    label: "自定义",
    value: "function",
  },
];

/**
 * 向 contentjs 发送消息，并等待响应
 * @param payload
 * @returns
 */
export const queryFromContent = async <T = any, R = any>(
  payload: T
): Promise<R> => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  });
  console.log({ payload });
  return new Promise((resolve) => {
    //
    chrome.tabs.sendMessage(
      tab.id!,
      {
        type: "INDEXEDDB_QUERY_BG_TO_CONTENT",
        tabId: tab.id,
        payload,
      },
      (response) => {
        if (chrome.runtime.lastError) {
          console.log("消息失败：", chrome.runtime.lastError.message);
          resolve(null as any);
          return;
        }
        resolve(response);
      }
    );
  });
};
