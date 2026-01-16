import db from "@/db/db";
import { RuleItem } from "@/types";

/**
 * 解析路径参数模板
 * @param template 模板，如 /api/users/{id}?status={status}
 * @param url 实际 url
 * @returns 匹配结果和参数
 */
const matchPathParams = (
  template: string,
  url: string
): { matched: boolean; params: Record<string, string> } => {
  // 分离路径和 queryString
  const [templatePath, templateQuery] = template.split("?");
  const [urlPath, urlQuery] = url.split("?");

  // 1. 匹配路径部分
  const escaped = templatePath.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  const regexPattern = escaped.replace(/\\\{([^}]+)\\\}/g, "([^/]+)");
  const pathRegex = new RegExp(`^${regexPattern}$`);
  const pathMatch = urlPath.match(pathRegex);

  if (!pathMatch) {
    return { matched: false, params: {} };
  }

  // 提取路径参数名
  const pathParamNames = [...templatePath.matchAll(/\{([^}]+)\}/g)].map(
    (m) => m[1]
  );
  const params: Record<string, string> = {};
  pathParamNames.forEach((name, index) => {
    params[name] = pathMatch[index + 1] || "";
  });

  // 2. 匹配 queryString 部分（可选）
  if (templateQuery && urlQuery) {
    const templatePairs = templateQuery.split("&");
    const urlPairs = urlQuery.split("&");

    for (const templatePair of templatePairs) {
      const [key] = templatePair.split("=");
      const urlPair = urlPairs.find((p) => p.startsWith(key + "="));
      if (urlPair) {
        params[key] = urlPair.split("=")[1] || "";
      }
    }
  }

  return { matched: true, params };
};

/**
 * 规则
 */
const rules: RuleItem[] = [];

/**
 * 判断是否是完整的url
 * @param url url地址
 * @returns
 */
const isFullUrl = (url: string) => {
  return /^https?:\/\//i.test(url);
};

/**
 * URL 匹配结果（包含提取的参数）
 */
export interface ValidUrlResult extends RuleItem {
  params?: Record<string, string>;
}

/**
 * 是否需要拦截
 * @param requestUrl 请求地址
 * @returns
 */
export const isValidUrl = async (
  requestUrl: string | URL
): Promise<ValidUrlResult | false> => {
  // 将规则缓存到内存中
  if (rules.length === 0) {
    const r = await db.rules.toArray().then();
    rules.push(...r);
  }
  // 获取url地址
  const url =
    typeof requestUrl === "string" ? requestUrl : requestUrl.toString();

  // 匹配优先级：
  // 1. 精确匹配
  // 2. 路径参数匹配 {param}

  // 精确匹配
  const matchRule = rules
    .filter((m) => m.enabled !== false)
    .find((rule) => {
      // 如果是完整的url，直接匹配
      return rule.url === url;
    });

  if (matchRule) {
    return matchRule;
  }

  // 路径参数匹配
  let matchedParams: Record<string, string> = {};
  const pathMatchRule = rules
    .filter((m) => m.enabled !== false)
    .find((rule) => {
      const result = matchPathParams(rule.url, url);
      if (result.matched) {
        matchedParams = result.params;
      }
      return result.matched;
    });

  if (pathMatchRule) {
    return { ...pathMatchRule, params: matchedParams };
  }

  return false;
};
