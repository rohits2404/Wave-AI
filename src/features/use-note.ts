import { useNoteId } from "@/hooks/use-note-id";
import { api } from "@/lib/hono/hono-rpc";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { toast } from "sonner";

// Create Note Types
type RequestCreateNoteType = InferRequestType<
    typeof api.note.create.$post
>["json"];

type ResponseCreateNoteType = InferResponseType<
    typeof api.note.create.$post,
    200
>;

// Update Note Types
type RequestUpdateNoteType = InferRequestType<
    (typeof api.note.update)[":id"]["$patch"]
>["json"];

type ResponseUpdateNoteType = InferResponseType<
    (typeof api.note.update)[":id"]["$patch"],
    200
>;

// Create Note
export const useCreateNote = () => {
    const queryClient = useQueryClient();
    const { setNoteId } = useNoteId();

    return useMutation<ResponseCreateNoteType, Error, RequestCreateNoteType>({
        mutationFn: async (json) => {
            const response = await api.note.create.$post({ json });

            if (!response.ok) {
                throw new Error("Failed To Create Note");
            }

            return await response.json();
        },

        onSuccess: (response) => {
            const noteId = response.data.id;

            setNoteId(noteId);

            queryClient.invalidateQueries({
                queryKey: ["notes"],
                refetchType: "all",
            });
        },

        onError: (error) => {
            toast.error(error.message || "Failed To Create Note");
        },
    });
};

// Get All Notes
export const useNotes = (page: number = 1, limit: number = 20) => {
    return useQuery({
        queryKey: ["notes", page, limit],

        queryFn: async () => {
            const response = await api.note.all.$get({
                query: { page, limit },
            });

            if (!response.ok) {
                throw new Error("Failed To Fetch Notes");
            }

            return await response.json();
        },
    });
};

// Get Single Note
export const useNote = (id: string) => {
    return useQuery({
        queryKey: ["note", id],

        queryFn: async () => {
            const response = await api.note[":id"].$get({
                param: { id },
            });

            if (!response.ok) {
                throw new Error("Failed To Fetch Note");
            }

            return await response.json();
        },

        enabled: Boolean(id),
    });
};

// Update Note
export const useUpdateNote = () => {
    const queryClient = useQueryClient();

    return useMutation<
        ResponseUpdateNoteType,
        Error,
        { id: string; json: RequestUpdateNoteType }
    >({
        mutationFn: async ({ id, json }) => {
            const response = await api.note.update[":id"]["$patch"]({
                param: { id },
                json,
            });

            if (!response.ok) {
                throw new Error("Failed To Update Note");
            }

            return await response.json();
        },

        onSuccess: () => {
            toast.success("Changes Saved!");

            queryClient.invalidateQueries({
                queryKey: ["notes"],
                refetchType: "all",
            });
        },

        onError: (error) => {
            toast.error(error.message || "Failed To Update Note");
        },
    });
};
