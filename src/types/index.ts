export interface RuleItem {
  /**
   * 主键
   */
  id?: number;
  /**
   * 哪个网站
   */
  host: string;
  /**
   * 匹配的类型
   * @description equal | pathParams
   */
  urlType: string;
  /**
   * 匹配的url
   */
  url: string;
  /**
   * 响应类型
   * @description json | function | url
   */
  responseType: string;
  /**
   * 响应的json
   */
  responseJson?: string;
  /**
   * 响应的函数
   */
  responseFunction?: string;
  /**
   * 响应的url
   */
  responseUrl?: string;
  /**
   * 是否生效
   */
  enabled?: boolean;
  /**
   * 唯一id
   */
  rid?: string;
}

export interface RuleMessageBase<T> {
  /**
   * 消息ID
   */
  id: string;
  /**
   * 消息数据
   */
  data: T;
  /**
   * 消息类型
   */
  type: string;
}

/**
 * 规则消息
 * @description 用于在content和background之间传递规则数据
 */
export type RuleMessage = RuleMessageBase<RuleItem>;

/**
 * 规则消息新增返回值
 */
export type RuleMessageAddResult = RuleMessageBase<{
  /**
   * 插入的id
   */
  id: number;
}>;
