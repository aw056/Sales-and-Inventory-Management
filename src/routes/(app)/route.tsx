import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import AppSidebar from "#/components/AppSidebar";
import HeaderSidebar from "#/components/HeaderSidebar";
import { SidebarInset, SidebarProvider } from "#/components/ui/sidebar";

const queryClient = new QueryClient();
export const Route = createFileRoute("/(app)")({
	component: AppSidebarLayout,
});

function AppSidebarLayout() {
	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset>
				<HeaderSidebar />
				<main className="p-8">
					<QueryClientProvider client={queryClient}>
						<Outlet />
					</QueryClientProvider>
				</main>
			</SidebarInset>
		</SidebarProvider>
	);
}
