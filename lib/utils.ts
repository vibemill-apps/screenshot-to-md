// Utility helpers for the ScreenMD tool.

/**
 * Copies text to clipboard. Returns true on success.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textarea);
    return success;
  }
}

/**
 * Generates a deterministic mock markdown from a data URL.
 * This simulates OCR output for demo purposes.
 */
export function generateMockMarkdown(dataUrl: string): string {
  const hash = dataUrl.length % 100;
  const lines = [
    `# Screenshot ${new Date().toLocaleDateString()}`,
    "",
    "## Extracted Content",
    "",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "",
    "- Bullet point A",
    "- Bullet point B",
    "- Bullet point C",
    "",
    "### Code Block",
    "```python",
    "def hello():\n    print('Hello, world!')",
    "```",
    "",
    `> *Mock output — hash ${hash}*`,
  ];
  return lines.join("\n");
}
