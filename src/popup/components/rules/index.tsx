import { queryFromContent } from "@/popup/utils";
import { RuleItem } from "@/types";
import { RESPONSE_TYPE, URL_TYPE } from "@/utils/constants";
import { Switch, Table, Tooltip } from "antd";
import { Menu, Item, useContextMenu, ItemParams } from "react-contexify";
import "react-contexify/dist/ReactContexify.css";
import { createPortal } from "react-dom";

/**
 * 规则列表
 */
interface RuleProps {
  /**
   * 规则列表数据
   */
  data?: RuleItem[];
  /**
   * 编辑规则
   * @param record 规则数据
   * @returns
   */
  onEdit?: (record: RuleItem) => void;
  /**
   * 删除规则
   * @param record 规则数据
   * @returns
   */
  onDelete?: (record: RuleItem) => void;

  /**
   * 编辑规则
   * @param record 规则数据
   * @returns
   */
  onUpdate?: (record: RuleItem) => void;
}

/**
 * 右键菜单ID
 */
const MENU_ID = "table_row_context_menu";

/**
 * 规则列表
 */
const Rules = (props: RuleProps) => {
  /**
   * 列定义
   */
  const columns = [
    {
      title: "URL",
      dataIndex: "url",
      key: "url",
      ellipsis: true,
      render: (url: string) => {
        return (
          <Tooltip title={url}>
            <span className="text-gray-700 dark:text-white">{url}</span>
          </Tooltip>
        );
      },
    },
    {
      title: "拦截类型",
      width: 100,
      dataIndex: "urlType",
      key: "urlType",
      render: (urlType: "equal" | "pathParams") => {
        return URL_TYPE[urlType] ?? "";
      },
    },
    {
      title: "响应方式",
      width: 100,
      dataIndex: "responseType",
      key: "responseType",
      render: (responseType: "json" | "function") => {
        return RESPONSE_TYPE[responseType] ?? "";
      },
    },
    {
      title: "生效",
      width: 80,
      render: (record: RuleItem) => {
        console.log("eee");
        return (
          <Switch
            size="small"
            checked={record.enabled !== false}
            onChange={async (v) => {
              await queryFromContent({
                type: "UPDATE_RULE",
                data: {
                  ...record,
                  enabled: v,
                },
              });
              props.onUpdate?.({
                ...record,
                enabled: v,
              });
            }}
          />
        );
      },
    },
  ];

  /**
   * 显示和隐藏右键菜单
   */
  const { show, hideAll } = useContextMenu({
    id: MENU_ID,
  });

  /**
   * 显示右键菜单
   */
  const handleContextMenu = (e: any, record: RuleItem) => {
    e.preventDefault();
    show({ event: e, props: record });
  };

  /**
   * 右键编辑
   */
  const handleEdit = (e: ItemParams<RuleItem>) => {
    props.onEdit?.(e.props!);
    hideAll();
  };

  /**
   * 右键删除
   */
  const handleDelete = (e: ItemParams<RuleItem>) => {
    props.onDelete?.(e.props!);
    hideAll();
  };

  return (
    <>
      <div>
        <Table
          rowKey="id"
          dataSource={props.data}
          columns={columns}
          pagination={false}
          size="small"
          scroll={{ y: 300 }}
          onRow={(record) => {
            return {
              onContextMenu: (e) => handleContextMenu(e, record),
            };
          }}
        />
      </div>
      {createPortal(
        <Menu id={MENU_ID} className="w-28 min-w-28">
          <Item onClick={handleEdit}>编辑</Item>
          <Item onClick={handleDelete}>删除</Item>
        </Menu>,
        document.body
      )}
    </>
  );
};

export default Rules;
