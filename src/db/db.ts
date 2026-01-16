import { RuleItem } from "@/types";
import Dexie from "dexie";

/**
 * 数据库定义
 */
interface RuleDb extends Dexie {
  rules: Dexie.Table<RuleItem, number>;
}

/**
 * 数据库实例
 */
const db = new Dexie("mock-rules") as RuleDb;

/**
 * 数据库版本
 */
db.version(1.2).stores({
  rules: "++id, host, url, createdAt, updatedAt",
});

export default db;
