import type z from "zod";
import type { products } from "#/db/schema";
import type {
	createProductSchema,
	updateProductSchema,
} from "../schemas/product.schema";

export type Product = typeof products.$inferSelect;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductFilters = {
	businessId: string;
	search?: string;
	categoryId?: string;
	page: number;
	limit: number;
};
