import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/ideas")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      {
        // Anything that should be available on each ideas route can be added here,
        // for example a sidebar with filters or something like that.
      }
      <Outlet></Outlet>
    </div>
  );
}
