import { Button, Space, Switch, Tabs, ConfigProvider, theme } from "antd";
import { useEffect, useState } from "react";
import {
  addEffectsUrl,
  getCurrentTabHost,
  isUrlEffects,
  removeEffectsUrl,
} from "../utils";
import Rules from "./components/rules";
import RuleEditDrawer from "./components/rule-edit-drawer";
import { RuleItem } from "@/types";
import { v4 as uuidv4 } from "uuid";
import { queryFromContent } from "./utils";

const Popup = () => {
  /**
   * 当前页面是否进行拦截
   */
  const [currentUrlIsEffect, setCurrentUrlIsEffect] = useState(false);

  /**
   * 拦截规则列表
   */
  const [rules, setRules] = useState<RuleItem[]>([]);

  /**
   * 当前选中的规则
   */
  const [currentRule, setCurrentRule] = useState<RuleItem>();

  /**
   * 拦截规则编辑
   */
  const [editOpen, setEditOpen] = useState(false);

  const [isDark, setIsDark] = useState(false);

  /**
   * 删除规则
   */
  const handleDeleteRule = async (rule: RuleItem) => {
    await queryFromContent({
      type: "DELETE_RULE",
      data: {
        id: rule.id,
      },
    });
    await getRules();
  };

  /**
   * 编辑规则
   */
  const handleEditRule = (rule: RuleItem) => {
    setCurrentRule(rule);
    setEditOpen(true);
  };

  /**
   * 获取当前 tab 信息
   */
  const getTabInfos = async () => {
    const host = await getCurrentTabHost();
    const isEffect = await isUrlEffects(host);
    setCurrentUrlIsEffect(isEffect);
  };

  /**
   * 获取当前 tab 规则列表
   */
  const getRules = async () => {
    const response = await queryFromContent({
      type: "QUERY_RULES",
      id: uuidv4(),
    });
    setRules(response?.data ?? []);
  };

  /**
   * 当前网站是否生效
   */
  const handleSwitchChange = async (checked: boolean) => {
    const host = await getCurrentTabHost();
    if (checked) {
      await addEffectsUrl(host);
    } else {
      await removeEffectsUrl(host);
    }
    setCurrentUrlIsEffect(checked);
  };

  const tabItems = [
    {
      key: "1",
      label: "拦截规则",
      children: (
        <Rules
          data={rules}
          onDelete={handleDeleteRule}
          onUpdate={() => {
            getRules();
          }}
          onEdit={handleEditRule}
        />
      ),
    },
    {
      key: "2",
      label: "拦截日志",
      children: <div>拦截日志</div>,
    },
  ];

  useEffect(() => {
    getTabInfos();
    getRules();
  }, []);

  useEffect(() => {
    const darkMode = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(darkMode.matches);
    const listener = (e: any) => {
      setIsDark(e.matches);
    };
    darkMode.addEventListener("change", listener);
    return () => darkMode.removeEventListener("change", listener);
  }, []);

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <div className="w-[700px] dark:bg-[#1b1b1b] bg-[#fafafa] relative dark:text-white">
        <div className="bg-white dark:bg-[#282828] h-12 flex justify-between items-center px-5 border-b border-[#f0f0f0] dark:border-[#353535]">
          <div className="flex items-center gap-1">
            <img className="size-8" src="/images/256.png" alt="logo" />
            <span className="text-sm">蜃楼海市</span>
          </div>
          <Space>
            <Switch
              size="small"
              checked={currentUrlIsEffect}
              onChange={handleSwitchChange}
            />
            <span>当前站点生效</span>
          </Space>
        </div>
        <div className="h-[430px] bg-white dark:bg-[#282828] mx-2 mt-2 border border-[#f0f0f0] dark:border-[#353535] rounded-md px-5 relative">
          <Tabs size="small" items={tabItems} />
          <Button
            size="small"
            type="primary"
            className="absolute top-1.5 right-5"
            onClick={() => {
              setCurrentRule(void 0);
              setEditOpen(true);
            }}
          >
            创建规则
          </Button>
        </div>
        <div className="flex justify-end items-center h-8 pr-2">
          <span className="text-sm font-normal ml-1 text-gray-500">
            {__APP_VERSION__}
          </span>
        </div>
        <RuleEditDrawer
          rule={currentRule}
          open={editOpen}
          onClose={() => setEditOpen(false)}
          onSave={() => getRules()}
          theme={isDark ? "dark" : "light"}
        />
      </div>
    </ConfigProvider>
  );
};

export default Popup;
