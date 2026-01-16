import {
  initResponseFunction,
  initResponseJson,
  responseTypeOptions,
  urlTypeOptions,
} from "@/popup/utils";
import { RuleItem } from "@/types";
import { Form, FormInstance, Input, Radio, Select, Space } from "antd";
import { useEffect } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";

interface RuleEditFormProps {
  setForm: (form: FormInstance<RuleItem>) => void;
  /**
   * 主题
   */
  theme?: "dark" | "light";
}

const RuleEditForm = (props: RuleEditFormProps) => {
  const [form] = Form.useForm();

  useEffect(() => {
    props.setForm(form);
  }, [form]);

  return (
    <Form form={form} layout="vertical" size="small">
      <Form.Item name="id" noStyle>
        <Input type="hidden" />
      </Form.Item>
      <Form.Item
        label="URL"
        tooltip="路径参数示例：/api/users/{id}，可匹配 /api/users/123"
      >
        <Space.Compact className="w-full">
          <Form.Item name="urlType" noStyle initialValue="equal">
            <Select style={{ width: "90px" }} options={urlTypeOptions} />
          </Form.Item>
          <Form.Item
            name="url"
            noStyle
            rules={[{ required: true, message: "请输入URL" }]}
          >
            <Input placeholder="请输入URL" />
          </Form.Item>
        </Space.Compact>
      </Form.Item>

      <Form.Item name="responseType" label="返回形式" initialValue="json">
        <Radio.Group options={responseTypeOptions} />
      </Form.Item>
      <Form.Item
        label="返回内容"
        noStyle
        shouldUpdate={(pre: any, cur) => pre.responseType != cur.responseType}
      >
        {({ getFieldValue }) => {
          const responseType = getFieldValue("responseType");
          if (responseType === "json") {
            return (
              <Form.Item
                label="JSON内容"
                name="responseJson"
                initialValue={initResponseJson}
                rules={[{ required: true, message: "请输入返回内容" }]}
              >
                <CodeMirror
                  extensions={[json()]}
                  height="200px"
                  className="w-full"
                  theme={props.theme}
                />
              </Form.Item>
            );
          }
          return (
            <Form.Item
              label="自定义内容"
              name="responseFunction"
              initialValue={initResponseFunction}
              rules={[{ required: true, message: "请输入返回内容" }]}
            >
              <CodeMirror
                extensions={[javascript()]}
                height="200px"
                className="w-full"
                theme={props.theme}
              />
            </Form.Item>
          );
        }}
      </Form.Item>
    </Form>
  );
};

export default RuleEditForm;
