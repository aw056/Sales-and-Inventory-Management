import { and, count, desc, eq, ilike, not } from "drizzle-orm";
import { db } from "#/db";
import { products } from "#/db/schema";
import type { ProductFilters } from "../types/product.types";

export const productRepository = {
	async findAll(filters: ProductFilters) {
		const conditions = [
			eq(products.business_id, filters.businessId),
			not(eq(products.is_active, true)),
		];

		if (filters.search) {
			conditions.push(ilike(products.name, `%${filters.search}%`));
		}

		if (filters.categoryId) {
			conditions.push(eq(products.category_id, filters.categoryId));
		}

		const where = and(...conditions);
		const offset = (filters.page - 1) * filters.limit;

		const [data, totalResult] = await Promise.all([
			db
				.select()
				.from(products)
				.where(where)
				.orderBy(desc(products.created_at))
				.limit(filters.limit)
				.offset(offset),

			db.select({ total: count() }).from(products).where(where),
		]);

		return {
			data,
			total: totalResult[0].total,
			page: filters.page,
			limit: filters.limit,
		};
	},
};
