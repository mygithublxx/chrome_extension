import {
  Button,
  Drawer,
  DrawerProps,
  Form,
  FormInstance,
  Input,
  message,
  Radio,
  Select,
  Space,
} from "antd";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import {
  initResponseFunction,
  initResponseJson,
  queryFromContent,
  responseTypeOptions,
  urlTypeOptions,
} from "../../utils";
import { getCurrentTabHost } from "@/utils";
import { RuleItem } from "@/types";
import { useEffect, useMemo, useState } from "react";
import RuleEditForm from "./form";

/**
 * 规则编辑抽屉
 */
interface RuleEditDrawerProps extends Omit<DrawerProps, "onClose"> {
  /**
   * 要编辑的规则
   */
  rule?: RuleItem;
  /**
   * 关闭抽屉
   * @param e
   * @returns
   */
  onClose: (e?: React.MouseEvent | React.KeyboardEvent) => void;
  /**
   * 保存成功
   * @returns void
   */
  onSave?: () => void;
  /**
   * 主题
   */
  theme?: "dark" | "light";
}

const RuleEditDrawer = (props: RuleEditDrawerProps) => {
  // const [form] = Form.useForm();

  // console.log(form, typeof form, JSON.stringify(form));

  const [form, setForm] = useState<FormInstance<any>>();

  // const form = useMemo(() => Form.useForm()[0], [props.open]);

  const handleSave = async () => {
    try {
      const fields = await form?.validateFields();
      const host = await getCurrentTabHost();
      const result = await queryFromContent({
        type: fields.id ? "UPDATE_RULE" : "ADD_RULE",
        data: {
          ...fields,
          host,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      });
      console.log(fields, result);
      message.success("保存成功");
      props.onClose();
      props.onSave?.();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (props.rule) {
      form?.setFieldsValue(props.rule);
    } else {
      form?.resetFields();
    }
  }, [props.rule, form]);

  return (
    <Drawer
      open={props.open}
      width={680}
      title="创建规则"
      onClose={props.onClose}
      extra={
        <Space>
          <Button size="small" onClick={props.onClose}>
            取消
          </Button>
          <Button type="primary" size="small" onClick={handleSave}>
            保存
          </Button>
        </Space>
      }
    >
      <RuleEditForm setForm={setForm} theme={props.theme} />
    </Drawer>
  );
};
export default RuleEditDrawer;
