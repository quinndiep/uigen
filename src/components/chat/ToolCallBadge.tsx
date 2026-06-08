"use client";

import { Loader2 } from "lucide-react";

interface ToolCallBadgeProps {
  toolInvocation: {
    toolName: string;
    args: Record<string, any>;
    state: string;
    result?: unknown;
  };
}

export function getToolLabel(
  toolName: string,
  args: Record<string, any>
): string {
  const basename = (p: string) => p.split("/").filter(Boolean).pop() ?? p;

  if (toolName === "str_replace_editor") {
    const name = basename(args.path ?? "");
    switch (args.command) {
      case "create":
        return `Creating ${name}`;
      case "str_replace":
        return `Editing ${name}`;
      case "insert":
        return `Inserting into ${name}`;
      case "view":
        return `Viewing ${name}`;
    }
  }

  if (toolName === "file_manager") {
    const src = basename(args.path ?? "");
    if (args.command === "rename")
      return `Renaming ${src} → ${basename(args.new_path ?? "")}`;
    if (args.command === "delete") return `Deleting ${src}`;
  }

  return toolName;
}

export function ToolCallBadge({ toolInvocation }: ToolCallBadgeProps) {
  const { toolName, args, state, result } = toolInvocation;
  const isComplete = state === "result" && Boolean(result);
  const label = getToolLabel(toolName, args);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isComplete ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
