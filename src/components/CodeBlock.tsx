// A block of commands with a button that copies them.
import { Code } from "@squonkstack/ui/code";
import { CheckIcon, CopyIcon } from "@squonkstack/ui/icon";
import { IconButton } from "@squonkstack/ui/icon-button";
import { useEffect, useState } from "react";

// `wrap` breaks one long command over lines instead of scrolling it under the copy button.
export function CodeBlock({ children, copy = true, wrap = false, label = "Copy the command" }: { children: string; copy?: boolean; wrap?: boolean; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 1800);
    return () => clearTimeout(t);
  }, [state]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <div className={wrap ? "code-block code-block-wrap" : "code-block"}>
      <Code block tabIndex={0}>{children}</Code>
      {copy ? (
        <div className="code-copy">
          <IconButton
            variant="ghost"
            icon={state === "copied" ? <CheckIcon /> : <CopyIcon />}
            label={state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy: select the text instead" : label}
            onClick={onCopy}
          />
        </div>
      ) : null}
    </div>
  );
}
