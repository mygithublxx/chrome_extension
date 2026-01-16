import { isValidUrl } from "./utils";

(function () {
  const originalOpen = XMLHttpRequest.prototype.open;
  const originalSend = XMLHttpRequest.prototype.send;

  interface MockXMLHttpRequest extends XMLHttpRequest {
    _url: string | URL;
    _method: string;
  }

  /**
   * 获取url、 method 等信息
   */
  XMLHttpRequest.prototype.open = function (
    this: MockXMLHttpRequest,
    method,
    url: string | URL,
    async?: boolean,
    user?: string | null,
    password?: string | null
  ): void {
    this._url = url;
    this._method = method;
    return originalOpen.apply(this, [
      method,
      url,
      async ?? true,
      user,
      password,
    ]);
  };

  /**
   * 拦截请求，发送消息
   */
  XMLHttpRequest.prototype.send = function (
    this: MockXMLHttpRequest,
    body?: Document | BodyInit | null
  ) {
    isValidUrl(this._url).then((isValid) => {
      if (isValid) {
        console.log(
          `%cThe current request has been intercepted: %c${this._url}`,
          "color: red;font-weight:bold",
          "color: blue"
        );

        let responseJson = isValid.responseJson;

        // 如果当前请求是 POST，且有 body，且 body 是 JSON 字符串，则将 body 解析为 JSON 对象
        let parsedBody: any = body;
        if (
          this._method?.toUpperCase() === "POST" &&
          typeof body === "string"
        ) {
          try {
            parsedBody = JSON.parse(body);
          } catch (e) {
            parsedBody = {};
          }
        }

        if (isValid.responseType === "function") {
          try {
            const func = eval(`(${isValid.responseFunction})`);
            responseJson = JSON.stringify(func(this._url, parsedBody, isValid.params));
          } catch (error) {
            responseJson = `{"code": "00000", data: null, "description": "成功"}`;
            console.error(error);
          }
        }

        this.onload = () => {}; // ← 清空页面设置的回调，防止冲突
        setTimeout(() => {
          Object.defineProperty(this, "readyState", { value: 4 });
          Object.defineProperty(this, "status", { value: 200 });
          Object.defineProperty(this, "statusText", { value: "OK" });
          Object.defineProperty(this, "responseText", {
            value: responseJson,
          });
          const event = new ProgressEvent("load");

          if (typeof this.onreadystatechange === "function") {
            this.onreadystatechange.call(this, event);
          }

          if (typeof this.onload === "function") {
            this.onload.call(this, event);
          }
          this.dispatchEvent(new Event("readystatechange"));
          this.dispatchEvent(event);
          this.dispatchEvent(new Event("loadend"));
        }, 10);
      } else {
        originalSend.apply(this, arguments as any);
      }
    });
  };
})();
