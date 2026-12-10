import { Skeleton } from "#/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "#/components/ui/table";

export default function ProductSkeleton() {
	return (
		<Table>
			<TableBody>
				{Array.from({ length: 5 }).map((_, i) => (
					<TableRow key={i}>
						{Array.from({ length: 4 }).map((_, i) => (
							<TableCell key={i}>
								<Skeleton className="animate-pulse h-8" />
							</TableCell>
						))}
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
}
