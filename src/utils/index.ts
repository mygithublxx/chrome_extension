import { EFFECT_URL } from "./constants";

/**
 * 获取当前标签页信息
 * @returns 当前标签页
 */
export const getCurrentTab = async () => {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0];
};

/**
 * 获取当前域名
 * @returns 当前域名
 */
export const getCurrentTabHost = async () => {
  const tab = await getCurrentTab();
  const url = new URL(tab.url || "");
  return url.host;
};

/**
 * 当前域名是否生效
 * @param host 域名
 * @returns
 */
export const isUrlEffects = async (host: string) => {
  const urlEffects = await chrome.storage.local.get(EFFECT_URL);
  return urlEffects[EFFECT_URL]?.includes(host);
};

/**
 * 添加当前域名生效
 * @param host 域名
 * @returns
 */
export const addEffectsUrl = async (host: string) => {
  const urlEffects = await chrome.storage.local.get(EFFECT_URL);
  const urls = urlEffects[EFFECT_URL] || [];
  if (!urls.includes(host)) {
    urls.push(host);
    await chrome.storage.local.set({ [EFFECT_URL]: urls });
  }
};

/**
 * 移除当前域名生效
 * @param host 域名
 * @returns
 */
export const removeEffectsUrl = async (host: string) => {
  const urlEffects = await chrome.storage.local.get(EFFECT_URL);
  const urls = urlEffects[EFFECT_URL] || [];
  const index = urls.indexOf(host);
  if (index > -1) {
    urls.splice(index, 1);
    console.log(urls, host);
    await chrome.storage.local.set({ [EFFECT_URL]: urls });
  }
};
