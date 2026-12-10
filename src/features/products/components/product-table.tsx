import { DataTable } from "#/components/ui/data-table";
import { useProducts } from "../hooks/use-products";
import { columns } from "./columns";
import ProductSkeleton from "./product-skeleton";

export default function ProductTable() {
	const { data, isLoading } = useProducts({
		page: 1,
		limit: 10,
	});

	if (isLoading) return <ProductSkeleton />;
	return <DataTable columns={columns} data={data?.data ?? []} />;
}
