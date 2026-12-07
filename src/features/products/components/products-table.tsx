import { DataTable } from "#/components/ui/data-table";
import { useProducts } from "../hooks/use-products";
import { columns } from "./columns";

export default function ProductsTable() {
	const { data, isLoading } = useProducts({
		page: 1,
		limit: 10,
	});

	if (isLoading) return <p>Loading...</p>;
	return <DataTable columns={columns} data={data?.data ?? []} />;
}
