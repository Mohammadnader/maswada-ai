type Note = {
  id: string;
  userId: string;
  title: string;
  content: string;
  summary: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateNoteDTO={
  title: string;
  content: string;
}
export type updateNoteDTO={
  title: string;
  content: string;
}

export type AutoSaveStatus = "initial"|"saving" | "saved" | "unsaved";
export type { Note };


export type CreatTranslateDTO={
  noteId?:string;
  text?:string;
}
export type CreatSummarizeDTO={
  noteId?:string;
  text?:string;
}

export type CtreatTranslateResponseDTO={
  result:string;
}
export type CtreatSummarizeResponseDTO={
  result:string;
}
export type RewriteMode ="comedy"|"formal"|"casual";

export type CreatRewriteDTO={
  noteId?: string;
  text?:string;
  mode:RewriteMode;

}
export type CtreatRewriteResponseDTO={
  result:string;
}