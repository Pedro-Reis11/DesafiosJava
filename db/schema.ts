import { sqliteTable, text } from "drizzle-orm/sqlite-core";
export const progress = sqliteTable("progress", { userId: text("user_id").primaryKey(), payload: text("payload").notNull() });
