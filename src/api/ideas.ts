import api from "#/lib/axios";
import type { Idea } from "#/types";

export const fetchIdeas = async (): Promise<Idea[]> => {
  const { data } = await api.get("/ideas");
  return [...data].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
};

export const fetchIdea = async (ideaId: string): Promise<Idea> => {
  // Simulate loading delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const response = await api.get(`/ideas/${ideaId}`);
  return response.data;
};

export const createIdea = async (idea: {
  title: string;
  summary: string;
  description: string;
  tags: string[];
}): Promise<Idea> => {
  const response = await api.post("/ideas", {
    ...idea,
    createdAt: new Date().toISOString(),
  });
  return response.data;
};

export const deleteIdea = async (ideaId: string): Promise<void> => {
  await api.delete(`/ideas/${ideaId}`);
};

export const updateIdea = async (
  ideaId: string,
  updates: {
    title?: string;
    summary?: string;
    description?: string;
    tags?: string[];
  },
): Promise<Idea> => {
  const response = await api.put(`/ideas/${ideaId}`, updates);
  return response.data;
};
