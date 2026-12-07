import z from "zod";

export const createProductSchema = z.object({
	name: z.string().min(1, "Can't be empty"),
	sku: z.string().min(1, "Can't be empty"),
	category_id: z.string().min(1, "Can't be empty"),
	description: z.string(),
	unit: z.string(),
	selling_price: z.number().min(0, "Can't be negative"),
	cost_price: z.number().min(0, "Can't be negative"),
	low_stock_threshold: z.number(),
	is_active: z.boolean(),
});

export const updateProductSchema = createProductSchema.extend({
	id: z.uuid(),
});

export const deleteProductSchema = z.object({
	id: z.uuid(),
});

export const filterProductSchema = z.object({
	search: z.string().optional(),
	categoryId: z.string().optional(),
	page: z.number().min(1).default(1),
	limit: z.number().min(1).max(100).default(10),
});
