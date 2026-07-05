import type { CreateNoteDTO, Note, updateNoteDTO } from "@/types";
import { useAuth } from "@clerk/react";
import { useCallback } from "react";
import { API_BASE_URL } from "@/lib/utils";

function useNotesAPI() {
  const { getToken } = useAuth();

  // ── Stable helpers ────────────────────────────────────────────────────────
  // Each method calls getToken() directly at invocation time.
  // This avoids a chain of useCallback wrappers (getAuthToken → getAllNotes)
  // that each re-create when getToken's identity changes, which was causing
  // the HomePageEffect dependency to be perpetually "new".

  const getAllNotes = useCallback(async () => {
    const token = await getToken();
    if (!token) {
      console.error("getAllNotes: token not found");
      return [] as Note[];
    }
    const response = await fetch(`${API_BASE_URL}/api/notes`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data: { notes: Note[] } = await response.json();
    return data.notes;
  }, [getToken]);

  const createNote = useCallback(
    async (note: CreateNoteDTO) => {
      const token = await getToken();
      if (!token) {
        console.error("createNote: token not found");
        return null;
      }
      const response = await fetch(`${API_BASE_URL}/api/notes`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });
      const data: { note: Note } = await response.json();
      return data.note;
    },
    [getToken]
  );

  const getNoteById = useCallback(
    async (id: string) => {
      const token = await getToken();
      if (!token) {
        console.error("getNoteById: token not found");
        return null;
      }
      const response = await fetch(`${API_BASE_URL}/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data: { note: Note } = await response.json();
      return data.note;
    },
    [getToken]
  );

  const updateNote = useCallback(
    async (id: string, note: updateNoteDTO) => {
      const token = await getToken();
      if (!token) {
        console.error("updateNote: token not found");
        return null;
      }
      const response = await fetch(`${API_BASE_URL}/api/notes/${id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });
      const data: { note: Note } = await response.json();
      return data.note;
    },
    [getToken]
  );

  const deleteNote = useCallback(
    async (id: string) => {
      const token = await getToken();
      if (!token) {
        console.error("deleteNote: token not found");
        return false;
      }
      const response = await fetch(`${API_BASE_URL}/api/notes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.ok;
    },
    [getToken]
  );

  return {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote,
  };
 
}

export default useNotesAPI;