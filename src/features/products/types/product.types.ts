import type z from "zod";
import type { products } from "#/db/schema";
import type {
	createProductSchema,
	filterProductSchema,
	updateProductSchema,
} from "../schemas/product.schema";

export type Product = typeof products.$inferSelect;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type fitlerProduct = z.infer<typeof filterProductSchema>;
export type filterProductInput = {
	businessId: string;
	filters: fitlerProduct;
};
