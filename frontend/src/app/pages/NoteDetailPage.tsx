import { useCallback, useEffect, useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/common/GlassCard";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import useNotesAPI from "@/hooks/useNotesAPI";
import type { Note, RewriteMode } from "@/types";
import { toast } from "sonner";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import AutoSaveIndicator from "@/components/note/AutoSaveindicator";
import useAutoSave from "@/hooks/useAutoSave";
import useAiFeaturesAPI from "@/hooks/useAiFeaturesAPI";
import { detectTextDirection } from "@/lib/utils";
import { useIntl, FormattedMessage } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Languages,
  MessageSquareText,
  ChevronDown,
  Loader2,
} from "lucide-react";

export function NoteDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getNoteById, updateNote, deleteNote } = useNotesAPI();
  const { translate, summarize, Rewrite } = useAiFeaturesAPI();
  const [note, setNote] = useState<Note | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [userEdited, setUserEdited] = useState(false);

  const intl = useIntl();
  const { isRTL } = useLanguage();

  // Dynamically select back-arrow direction based on locale
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const textDirection = useMemo(() => {
    return detectTextDirection(note?.content || "");
  }, [note?.content]);

  const handleSave = useCallback(async () => {
    if (!note) return;
    await updateNote(note.id, { title: note.title, content: note.content });
    setUserEdited(false);
  }, [note, updateNote]);

  const { autoSaveStatus, setAutoSaveStatus } = useAutoSave({
    note,
    userEdited,
    handleSave,
  });

  const handleBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    const fetchNote = async () => {
      if (!id) return;
      const note = await getNoteById(id);
      if (note) {
        setNote(note);
        setIsLoading(false);
      }
    };
    fetchNote();
  }, [getNoteById, id]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNote((prev) => (prev ? { ...prev, title: e.target.value } : null));
    setUserEdited(true);
    setAutoSaveStatus("unsaved");
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNote((prev) => (prev ? { ...prev, content: e.target.value } : null));
    setUserEdited(true);
    setAutoSaveStatus("unsaved");
  };

  const handleDelete = async () => {
    if (!note) return;
    const success = await deleteNote(note.id);
    if (success) {
      navigate("/");
      toast.success(intl.formatMessage({ id: "toast.deleted" }));
    }
  };

  const handleTranslate = async () => {
    if (!note) return;
    const result = await translate({ noteId: note.id });
    if (result) {
      setNote((prev) => (prev ? { ...prev, content: result } : null));
      setUserEdited(true);
      setAutoSaveStatus("unsaved");
      toast.success(intl.formatMessage({ id: "toast.translated" }));
      return;
    }
    toast.error(intl.formatMessage({ id: "toast.translateFail" }));
  };

  const handleSummarize = async () => {
    if (!note) return;
    const result = await summarize({ noteId: note.id });
    if (result) {
      setNote((prev) => (prev ? { ...prev, content: result } : null));
      setUserEdited(true);
      setAutoSaveStatus("unsaved");
      toast.success(intl.formatMessage({ id: "toast.summarized" }));
      return;
    }
    toast.error(intl.formatMessage({ id: "toast.summarizeFail" }));
  };

  const handleRewrite = async (mode: RewriteMode) => {
    if (!note) return;
    const result = await Rewrite({ noteId: note.id, mode });
    if (result) {
      setNote((prev) => (prev ? { ...prev, content: result } : null));
      setUserEdited(true);
      setAutoSaveStatus("unsaved");
      toast.success(intl.formatMessage({ id: "toast.rewritten" }));
      return;
    }
    toast.error(intl.formatMessage({ id: "toast.rewriteFail" }));
  };

  if (!note && isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-3 text-muted-foreground font-medium max-w-4xl mx-auto">
        <Loader2 className="h-5 w-5 animate-spin text-primary/60" />
        <span className="text-sm tracking-wide animate-pulse">
          <FormattedMessage id="notes.loading" />
        </span>
      </div>
    );
  }

  return (
    <GlassCard className="p-0 md:p-0 flex flex-col shadow-2xl border border-border/40 dark:border-white/5 backdrop-blur-md rounded-2xl max-w-4xl mx-auto overflow-hidden relative bg-background/50">

      {/* Top Navigation & Actions Bar (Sticky Header) */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/40 p-4 md:px-8 bg-background/40 backdrop-blur-xl transition-all">

        {/* Start Group: Navigation & Dynamic Status Indicator */}
        <div className="flex items-center gap-4">
          <Button
            className="flex items-center gap-2 h-8.5 px-3 text-sm font-medium text-muted-foreground hover:text-foreground bg-background/60 hover:bg-accent border border-border/60 hover:border-border/80 rounded-lg transition-all shadow-sm cursor-pointer"
            onClick={handleBack}
          >
            {/* Arrow flips direction based on locale */}
            <BackArrow size={15} className="transition-transform group-hover:-translate-x-0.5" />
            <FormattedMessage id="notes.back" />
          </Button>

          <div className="h-4 w-[1px] bg-border/60 hidden sm:block" />

          <AutoSaveIndicator status={autoSaveStatus} />
        </div>

        {/* End Group: Destructive Options */}
        <div className="flex items-center">
          <DeleteDialog
            handleDelete={handleDelete}
            title={intl.formatMessage({ id: "notes.deleteNote" })}
            description={intl.formatMessage({ id: "notes.deleteDescription" })}
          />
        </div>
      </div>

      {/* AI Contextual Action Toolbar */}
      <div className="flex flex-wrap items-center gap-2 px-6 md:px-8 py-2.5 bg-muted/30 border-b border-border/30 dark:bg-slate-900/20">

        {/* Translate */}
        <div>
          <Button
            onClick={handleTranslate}
            className="inline-flex items-center justify-center h-8 gap-1.5 px-3 text-xs font-medium text-foreground/80 bg-background border border-border rounded-lg shadow-sm hover:bg-accent hover:text-accent-foreground active:bg-accent/80 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Languages className="h-3.5 w-3.5 text-muted-foreground" />
            <FormattedMessage id="notes.translate" />
          </Button>
        </div>

        {/* Summarize */}
        <div>
          <Button
            onClick={handleSummarize}
            className="inline-flex items-center justify-center h-8 gap-1.5 px-3 text-xs font-medium text-foreground/80 bg-background border border-border rounded-lg shadow-sm hover:bg-accent hover:text-accent-foreground active:bg-accent/80 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
            <FormattedMessage id="notes.summarize" />
          </Button>
        </div>

        {/* Change Tone Dropdown */}
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="inline-flex items-center justify-center h-8 gap-1.5 px-3 text-xs font-medium text-foreground/80 bg-background border border-border rounded-lg shadow-sm hover:bg-accent hover:text-accent-foreground active:bg-accent/80 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <MessageSquareText className="h-3.5 w-3.5 text-muted-foreground" />
                <span><FormattedMessage id="notes.changeTone" /></span>
                <ChevronDown className="h-3 w-3 ms-0.5 text-muted-foreground/60" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              className="w-40 min-w-[130px] bg-popover text-popover-foreground border border-border rounded-lg p-1 shadow-md animate-in fade-in-50 zoom-in-95 duration-100"
            >
              <DropdownMenuLabel className="px-2 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider select-none">
                <FormattedMessage id="notes.selectTone" />
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="h-px bg-border my-1" />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => handleRewrite("formal")}
                  className="flex items-center px-2 py-1.5 text-xs rounded-md hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors outline-none font-medium"
                >
                  <FormattedMessage id="notes.tone.formal" />
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleRewrite("casual")}
                  className="flex items-center px-2 py-1.5 text-xs rounded-md hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors outline-none font-medium"
                >
                  <FormattedMessage id="notes.tone.casual" />
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleRewrite("comedy")}
                  className="flex items-center px-2 py-1.5 text-xs rounded-md hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors outline-none font-medium"
                >
                  <FormattedMessage id="notes.tone.comedy" />
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Editor Canvas */}
      <div className="flex flex-col gap-5 p-6 md:p-10 pt-6">
        {/* Title Field */}
        <Input
          value={note?.title ?? ""}
          onChange={handleTitleChange}
          className="focus-visible:ring-0 focus-visible:ring-offset-0 h-auto bg-transparent border-none text-3xl md:text-4xl font-bold shadow-none p-0 rounded-none tracking-tight text-foreground placeholder:text-muted-foreground/25 focus:outline-none"
          placeholder={intl.formatMessage({ id: "notes.untitled" })}
        />

        {/* Content Textarea */}
        <Textarea
          dir={textDirection}
          value={note?.content ?? ""}
          onChange={handleContentChange}
          placeholder={intl.formatMessage({ id: "notes.placeholder" })}
          className="focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent border-none shadow-none min-h-[65vh] resize-none p-0 text-base md:text-lg leading-relaxed text-foreground/90 placeholder:text-muted-foreground/25 focus:outline-none selection:bg-primary/10"
        />
      </div>
    </GlassCard>
  );
}