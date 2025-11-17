import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  price: integer("price").notNull().default(0),
  initialQuantity: integer("initial_quantity").notNull(),
  currentQuantity: integer("current_quantity").notNull(),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  currentQuantity: true,
}).extend({
  name: z.string().min(1, "Бүтээгдэхүүний нэр оруулна уу"),
  price: z.number().min(0, "Үнэ 0-ээс их эсвэл тэнцүү байх ёстой"),
  initialQuantity: z.number().min(1, "Тоо хэмжээ 1-ээс их байх ёстой"),
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
