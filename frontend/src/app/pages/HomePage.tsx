import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { ClipboardPlusIcon, Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Note } from "@/types";
import useNotesAPI from "@/hooks/useNotesAPI";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/react";
import { FormattedMessage, useIntl } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";

export function HomePage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoadingNotes, setIsLoadingNotes] = useState(true);
  const { getAllNotes, createNote } = useNotesAPI();
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();
  const intl = useIntl();
  const { isRTL } = useLanguage();



  // ✅ Only depend on the stable Clerk auth flags.
  // getAllNotes is intentionally excluded: its useCallback identity changes
  // on every Clerk token refresh, which would cause this effect to re-fire
  // in an uncontrolled loop. Since getAllNotes itself reads the latest token
  // at call-time via getToken(), it is always up-to-date when invoked here.
  useEffect(() => {
    if (!isLoaded || !isSignedIn) {
      return;
    }

    let cancelled = false; // guard against setting state on unmounted component

    const fetchNotes = async () => {
      setIsLoadingNotes(true);
      try {
        const data = await getAllNotes();
        if (!cancelled) {
          setNotes(data ?? []);
        }
      } finally {
        if (!cancelled) setIsLoadingNotes(false);
      }
    };

    fetchNotes();

    return () => {
      cancelled = true; // cleanup: ignore response if component unmounts mid-flight
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, isSignedIn]); // ← stable Clerk flags only

  const handleCreatNote = async () => {
    if (!isLoaded || !isSignedIn) {
      navigate("/sign-in");
      return;
    }
    const note = await createNote({ title: "New Note", content: "-" });
    if (note) {
      navigate(`/notes/${note.id}`);
    }
  };

  const handleNoteClick = (id: string) => {
    navigate(`/notes/${id}`);
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <GlassCard className="px-4 py-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">
            <FormattedMessage id="notes.myNotes" />
          </h1>
          <Button onClick={handleCreatNote}>
            <ClipboardPlusIcon className="ms-0 me-2 h-4 w-4" />
            <FormattedMessage id="notes.create" />
          </Button>
        </div>

        {/* Search bar — icon position flips for RTL */}
        <div className="relative">
          <Search
            className={`absolute top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4 ${
              isRTL ? "right-2" : "left-2"
            }`}
          />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={intl.formatMessage({ id: "notes.search" })}
            className={`focus-visible:ring-0 focus-visible:ring-offset-0 ${
              isRTL ? "pr-8 text-right" : "pl-8"
            }`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* ── Loading skeleton ── */}
          {isLoadingNotes &&
            Array.from({ length: 3 }).map((_, i) => (
              <GlassCard key={i} className="p-4 flex flex-col gap-3 animate-pulse">
                <div className="h-5 w-2/3 rounded-md bg-muted-foreground/15" />
                <div className="h-3 w-full rounded-md bg-muted-foreground/10" />
                <div className="h-3 w-4/5 rounded-md bg-muted-foreground/10" />
              </GlassCard>
            ))}

          {/* ── Empty state ── */}
          {!isLoadingNotes && filteredNotes.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground">
              <ClipboardPlusIcon className="h-10 w-10 opacity-25" />
              <p className="text-sm font-medium">
                {notes.length === 0 ? (
                  <><FormattedMessage id="notes.create" /> →</>
                ) : (
                  "No matching notes found."
                )}
              </p>
            </div>
          )}

          {/* ── Notes grid ── */}
          {!isLoadingNotes &&
            filteredNotes.map((note) => (
              <GlassCard
                onClick={() => handleNoteClick(note.id)}
                key={note.id}
                className="p-4 cursor-pointer overflow-hidden flex flex-col gap-2"
              >
                {/* truncate prevents long titles from overflowing */}
                <h1 className="text-lg font-bold truncate">{note.title}</h1>

                {/* break-all for continuous text, line-clamp-3 caps at 3 lines */}
                <p className="text-sm text-muted-foreground break-all line-clamp-3">
                  {note.content}
                </p>
              </GlassCard>
            ))}
        </div>
      </GlassCard>
    </div>
  );
}
