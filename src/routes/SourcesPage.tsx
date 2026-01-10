import { Link } from "react-router-dom";
import { useState } from "react";
import { useCreateSource, useSources, useUploadSource } from "../api/hooks";
import Card from "../components/common/Card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";

export default function SourcesPage() {
  const { data, isLoading, error } = useSources();
  const createSource = useCreateSource();
  const uploadSource = useUploadSource();
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [tags, setTags] = useState("");

  return (
    <div className="grid gap-6">
      <Card title="Add sources">
        <div className="grid gap-6">
          <div className="grid gap-2">
            <div className="text-sm font-medium">Upload file</div>
            <Input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  uploadSource.mutate(file);
                }
              }}
            />
          </div>

          <div className="grid gap-2">
            <div className="text-sm font-medium">Add URL (paper, blog, tweet, reddit)</div>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Optional title" />
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
            <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags (comma-separated)" />
            <Button
              onClick={() => {
                if (!url.trim()) return;
                createSource.mutate({
                  kind: "URL",
                  title: title.trim(),
                  uri: url.trim(),
                  tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
                });
                setUrl("");
                setTitle("");
                setTags("");
              }}
            >
              Add URL
            </Button>
          </div>

          <div className="grid gap-2">
            <div className="text-sm font-medium">Quick note</div>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Paste notes or excerpts..." rows={4} />
            <Button
              variant="secondary"
              onClick={() => {
                if (!note.trim()) return;
                createSource.mutate({
                  kind: "NOTE",
                  title: "Research note",
                  content: note.trim(),
                  tags: ["note"],
                });
                setNote("");
              }}
            >
              Save note
            </Button>
          </div>
        </div>
      </Card>

      <Card title="Sources">
        {isLoading ? "Loading..." : null}
        {error ? <div className="text-sm text-destructive">{String(error)}</div> : null}
        <ul className="mt-3 space-y-2">
          {Array.isArray(data) &&
            data.map((s: any) => (
              <li key={s.id} className="rounded-lg border px-3 py-2 text-sm">
                <Link to={`/sources/${s.id}`} className="font-medium text-primary">
                  {s.title || s.filename || s.uri}
                </Link>
              </li>
            ))}
        </ul>
      </Card>
    </div>
  );
}
