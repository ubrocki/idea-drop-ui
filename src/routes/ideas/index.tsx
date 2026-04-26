import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { fetchIdeas } from "@/api/ideas";
import IdeaCard from "#/components/IdeaCard";

const ideasQueryOptions = queryOptions({
  queryKey: ["ideas"],
  queryFn: fetchIdeas,
});

export const Route = createFileRoute("/ideas/")({
  head: () => ({
    meta: [
      {
        title: "IdeaHub - Browse ideas",
      },
    ],
  }),
  component: IdeasPage,
  loader: async ({ context: { queryClient } }) => {
    await queryClient.ensureQueryData(ideasQueryOptions);
  },
});

function IdeasPage() {
  const { data: ideas } = useSuspenseQuery(ideasQueryOptions);

  return (
    <div className="p-4">
      <div className="mb-10 rounded-2xl bg-white/80 p-8 shadow-sm ring-1 ring-slate-200 backdrop-blur">
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-indigo-600">
          Discover
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Browse fresh ideas
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Explore what people are building, dreaming, and improving. Pick an
          idea and turn inspiration into action.
        </p>
        <div className="mt-6 inline-flex items-center rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 ring-1 ring-indigo-200">
          {ideas.length} {ideas.length === 1 ? "idea" : "ideas"} available
        </div>
      </div>

      {ideas.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">No ideas yet</h2>
          <p className="mt-2 text-slate-600">
            Be the first one to share something brilliant ✨
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {ideas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      )}
    </div>
  );
}
