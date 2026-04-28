"use client";

import { useRef } from "react";

import { Button } from "@/components/ui/button";

type FileUploaderProps = {
  onFileSelected: (file: File) => void;
  isLoading?: boolean;
};

export function FileUploader({
  onFileSelected,
  isLoading = false,
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File | undefined) {
    if (!file || !isCsvFile(file)) {
      return;
    }

    onFileSelected(file);
  }

  return (
    <div
      className="rounded-lg border border-dashed p-6 text-center"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        handleFile(event.dataTransfer.files[0]);
      }}
    >
      <input
        ref={inputRef}
        accept=".csv,text/csv"
        className="hidden"
        disabled={isLoading}
        onChange={(event) => handleFile(event.target.files?.[0])}
        type="file"
      />
      <p className="mb-4 text-sm text-muted-foreground">
        Drop a CSV file here or choose one from your computer.
      </p>
      <Button
        disabled={isLoading}
        onClick={() => inputRef.current?.click()}
        type="button"
      >
        {isLoading ? "Loading..." : "Upload CSV"}
      </Button>
    </div>
  );
}

function isCsvFile(file: File): boolean {
  return file.name.toLowerCase().endsWith(".csv");
}
