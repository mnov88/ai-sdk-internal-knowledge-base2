import { Message } from "ai";
import { InferSelectModel } from "drizzle-orm";
import {
  pgTable,
  pgSchema,
  varchar,
  text,
  real,
  timestamp,
  json,
} from "drizzle-orm/pg-core";

export const neonAuthSchema = pgSchema("neon_auth");

export const usersSync = neonAuthSchema.table("users_sync", {
  id: text("id").primaryKey().notNull(),
  email: varchar("email").notNull(),
  name: text("name"),
  raw_json: json("raw_json"),
  created_at: timestamp("created_at").notNull(),
  updated_at: timestamp("updated_at"),
  deleted_at: timestamp("deleted_at"),
});

export const chat = pgTable("Chat", {
  id: text("id").primaryKey().notNull(),
  createdAt: timestamp("createdAt").notNull(),
  messages: json("messages").notNull(),
  authorId: text("authorId")
    .notNull()
    .references(() => usersSync.id),
});

export const chunk = pgTable("Chunk", {
  id: text("id").primaryKey().notNull(),
  filePath: text("filePath").notNull(),
  content: text("content").notNull(),
  embedding: real("embedding").array().notNull(),
});

export type Chat = Omit<InferSelectModel<typeof chat>, "messages"> & {
  messages: Array<Message>;
};

export type Chunk = InferSelectModel<typeof chunk>;
