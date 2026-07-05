import type {CreatRewriteDTO,CtreatRewriteResponseDTO, CreatTranslateDTO, CtreatTranslateResponseDTO,CtreatSummarizeResponseDTO, CreatSummarizeDTO } from "@/types";
import { useAuth } from "@clerk/react";
import { API_BASE_URL } from "@/lib/utils";
import { useCallback } from "react";

function useAiFeaturesAPI() {
  const { getToken } = useAuth();

  const translate = useCallback(
    async (note: CreatTranslateDTO): Promise<string | null> => {
      const token = await getToken();

      if (!token) {
        console.error("Token not found");
        return null;
      }

      const response = await fetch(`${API_BASE_URL}/api/ai/translate`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });

      const data: CtreatTranslateResponseDTO = await response.json();
      return data.result;
    },
    [getToken],
  );

  const summarize = useCallback(
    async (note: CreatSummarizeDTO): Promise<string | null> => {
      const token = await getToken();

      if (!token) {
        console.error("Token not found");
        return null;
      }

      const response = await fetch(`${API_BASE_URL}/api/ai/summarize`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });

      const data: CtreatSummarizeResponseDTO = await response.json();
      return data.result;
    },
    [getToken],
  );
  const Rewrite  = useCallback(
    async (note:CreatRewriteDTO ): Promise<string | null> => {
      const token = await getToken();

      if (!token) {
        console.error("Token not found");
        return null;
      }

      const response = await fetch(`${API_BASE_URL}/api/ai/rewrite`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });

      const data: CtreatRewriteResponseDTO = await response.json();
      return data.result;
    },
    [getToken],
  );

  return { translate,summarize,Rewrite};
}
export default useAiFeaturesAPI;
