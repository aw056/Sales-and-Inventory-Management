export const productKeys = {
	all: ["products"] as const,
	lists: () => [...productKeys.all, "list"] as const,
	list: (filters: {
		search?: string;
		categoryId?: string;
		page: number;
		limit: number;
	}) => [...productKeys.lists(), filters] as const,
	details: () => [...productKeys.all, "detail"] as const,
	detail: (productId: string) => [...productKeys.details(), productId] as const,
};
