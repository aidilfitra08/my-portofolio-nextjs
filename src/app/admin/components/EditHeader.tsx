"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faUser } from "@fortawesome/free-solid-svg-icons";
import { Card, Input, Label, TextArea } from "dil-ui";
import CVUpload from "./CVUpload";

import type { HeaderData } from "@/lib/portfolio-types";

interface EditHeaderProps {
  data: HeaderData;
  onChange: (data: HeaderData) => void;
}

export default function EditHeader({ data, onChange }: EditHeaderProps) {
  const handleChange = (field: keyof HeaderData, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FontAwesomeIcon icon={faEdit} className="text-accent-green text-xl" />
        <h2 className="text-2xl font-bold text-accent-green">
          Edit Header / About Section
        </h2>
      </div>

      <div className="space-y-6">
        {/* Greeting */}
        <div className="space-y-2">
          <Label
            htmlFor="header-greeting"
            className="text-sm font-bold text-accent-green"
          >
            Greeting
          </Label>
          <Input
            id="header-greeting"
            type="text"
            value={data.greeting}
            onChange={(e) => handleChange("greeting", e.target.value)}
            className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-accent-green/40 focus:border-accent-green font-mono text-sm"
          />
        </div>

        {/* Name */}
        <div className="space-y-2">
          <Label
            htmlFor="header-name"
            className="text-sm font-bold text-accent-green"
          >
            <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
            Full Name
          </Label>
          <Input
            id="header-name"
            type="text"
            value={data.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-accent-green/40 focus:border-accent-green font-mono text-sm"
          />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label
            htmlFor="header-title"
            className="text-sm font-bold text-[#0086a8] dark:text-[#00d9ff]"
          >
            Professional Title
          </Label>
          <Input
            id="header-title"
            type="text"
            value={data.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-[#00d9ff]/40 focus:border-[#00d9ff] font-mono text-sm"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label
            htmlFor="header-description"
            className="text-sm font-bold text-[#b45309] dark:text-[#ffb000]"
          >
            Description / Bio
          </Label>
          <TextArea
            id="header-description"
            value={data.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={5}
            className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-[#ffb000]/40 focus:border-[#ffb000] font-mono text-sm resize-none"
          />
        </div>

        {/* CV Upload */}
        <div className="space-y-2">
          <Label
            htmlFor="cv-file-input"
            className="text-sm font-bold text-accent-green"
          >
            CV (PDF)
          </Label>
          <CVUpload
            currentUrl={data.cvUrl}
            onUploaded={(url) =>
              onChange({
                ...data,
                cvUrl: url,
              })
            }
          />
        </div>

        {/* Preview */}
        <Card
          padding="md"
          className="mt-8 rounded border-2 border-accent-green bg-accent-green/5 dark:bg-[#0a0a0a]"
        >
          <p className="text-xs text-accent-green font-bold uppercase tracking-widest mb-2">
            PREVIEW
          </p>
          <p className="text-sm">
            <span className="text-[#2a2a2a] dark:text-[#e0e0e0]">
              {data.greeting}
            </span>
            <br />
            <span className="text-lg font-bold text-accent-green">
              {data.name}
            </span>
            <br />
            <span className="text-[#b45309] dark:text-[#ffb000] font-semibold">
              {data.title}
            </span>
            {data.cvUrl ? (
              <>
                <br />
                <span className="text-xs text-accent-green">
                  CV: {data.cvUrl}
                </span>
              </>
            ) : null}
          </p>
        </Card>
      </div>
    </div>
  );
}
