"use client";

import { useState } from "react";
import { Button, FileInput, Spinner } from "dil-ui";

interface CVUploadProps {
  onUploaded: (url: string) => void;
  currentUrl?: string | null;
}

const MAX_BYTES = 5 * 1024 * 1024; // 5MB

type MsgKind = "success" | "error" | "info" | null;

export default function CVUpload({ onUploaded, currentUrl }: CVUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageKind, setMessageKind] = useState<MsgKind>(null);
  const [hasUploadedThisSession, setHasUploadedThisSession] = useState(false);
  const [lastUploadedName, setLastUploadedName] = useState<string | null>(null);

  const handleFiles = async (files: File[]) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    if (file.type !== "application/pdf") {
      setMessage("Only PDF files are allowed.");
      setMessageKind("error");
      return;
    }

    if (file.size > MAX_BYTES) {
      setMessage("File too large. Max size is 5MB.");
      setMessageKind("error");
      return;
    }

    if (hasUploadedThisSession && lastUploadedName === file.name) {
      setMessage("Please upload a different CV (same file detected).");
      setMessageKind("info");
      return;
    }

    setUploading(true);
    setMessage(null);
    setMessageKind(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload-cv", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || "Upload failed");
      }

      setMessage("CV uploaded successfully. Replaced existing file.");
      setMessageKind("success");
      setHasUploadedThisSession(true);
      setLastUploadedName(file.name);
      onUploaded("/data/cv.pdf");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      setMessage(msg);
      setMessageKind("error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <FileInput
        id="cv-file-input"
        accept="application/pdf"
        maxFiles={1}
        showPreview={false}
        disabled={uploading}
        label={
          hasUploadedThisSession
            ? "Replace CV (uploaded this session)"
            : "Drag & drop your CV (PDF, max 5MB)"
        }
        helperText="Upload replaces the existing CV (stored as /public/data/cv.pdf). PDF only. Max 5MB."
        errorMessage={messageKind === "error" ? (message ?? undefined) : undefined}
        onFilesChange={(files) => {
          void handleFiles(files);
        }}
        className="border-2 border-dashed border-accent-green/50 hover:border-accent-green bg-[#f5f1e8] dark:bg-[#0a0a0a] min-h-24 text-sm font-mono"
      />

      <div className="flex items-center gap-3 text-xs mt-1 flex-wrap">
        <span className="text-[#6b6b6b] dark:text-[#a0a0a0]">
          {currentUrl ? "Current CV available." : "No CV uploaded yet."}
        </span>
        {currentUrl ? (
          <Button
            as="a"
            variant="outline"
            size="xs"
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-accent-green text-accent-green hover:bg-accent-green hover:text-black shadow-none"
          >
            View current CV
          </Button>
        ) : null}
      </div>

      {uploading ? (
        <div className="flex items-center gap-2 text-xs text-accent-green">
          <Spinner size="xs" label="Uploading CV..." />
          <span>Uploading...</span>
        </div>
      ) : null}

      {message && messageKind !== "error" ? (
        <p
          role="status"
          className={`text-xs ${
            messageKind === "success"
              ? "text-accent-green font-semibold"
              : "text-[#6b6b6b] dark:text-[#a0a0a0]"
          }`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
