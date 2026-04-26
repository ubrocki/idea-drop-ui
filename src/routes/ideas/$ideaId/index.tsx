import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  queryOptions,
  useSuspenseQuery,
  useMutation,
} from "@tanstack/react-query";
import { fetchIdea, deleteIdea } from "@/api/ideas";
import { Pencil, Trash2 } from "lucide-react";

const ideaQueryOptions = (ideaId: string) =>
  queryOptions({
    queryKey: ["idea", ideaId],
    queryFn: () => fetchIdea(ideaId),
  });

export const Route = createFileRoute("/ideas/$ideaId/")({
  component: IdeaDetailsPage,
  // The loader ensures that the idea data is fetched before the component renders (before route transition completes),
  // so we can use useSuspenseQuery in the component without worrying about loading states
  loader: async ({ params, context: { queryClient } }) => {
    const { ideaId } = params;

    // Here you could fetch data for the idea using the ideaId
    return queryClient.ensureQueryData(ideaQueryOptions(ideaId));
  },
});

function IdeaDetailsPage() {
  const { ideaId } = Route.useParams();
  const { data: idea } = useSuspenseQuery(ideaQueryOptions(ideaId));
  const navigate = useNavigate();

  const { mutate: deleteMutation, isPending } = useMutation({
    mutationFn: (id: string) => deleteIdea(id),
    onSuccess: () => {
      // After deletion, navigate back to the ideas list
      navigate({ to: "/ideas" });
    },
  });

  return (
    <div className="p-4">
      <div className="mb-4 flex items-start justify-between">
        <Link to="/ideas" className="flex items-center gap-1 text-blue-500">
          Back to Ideas
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/ideas/$ideaId/edit"
            params={{ ideaId }}
            aria-label="Edit idea"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-blue-600 transition hover:bg-blue-50"
          >
            <Pencil size={18} />
          </Link>

          <button
            type="button"
            aria-label="Delete idea"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isPending}
            onClick={() => deleteMutation(ideaId)}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      <h1 className="text-2xl font-bold mb-2">{idea.title}</h1>
      <p className="text-gray-600 mb-4">{idea.summary}</p>
      <div className="prose dark:prose-dark">
        <p>{idea.description}</p>
        <div className="mt-4">
          {idea.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-2 py-1 rounded-full text-sm mr-2"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
