"use client";

import { useState, useCallback, useRef } from "react";
import ImageDropzone from "@/lib/components/ImageDropzone";
import MarkdownOutput from "@/lib/components/MarkdownOutput";

export default function Home() {
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [markdown, setMarkdown] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleImage = useCallback((dataUrl: string) => {
    setImageDataUrl(dataUrl);
    setMarkdown("");
  }, []);

  const handleConvert = useCallback(async () => {
    if (!imageDataUrl) return;
    setLoading(true);
    // Simulate OCR processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Generate mock markdown based on image data (deterministic-ish)
    const mock = generateMockMarkdown(imageDataUrl);
    setMarkdown(mock);
    setLoading(false);
  }, [imageDataUrl]);

  const handleClear = useCallback(() => {
    setImageDataUrl(null);
    setMarkdown("");
  }, []);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-1050 text-gray-900 dark:text-gray-100 font-sans antialiased">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">ScreenMD</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Convert any screenshot to clean, searchable markdown instantly
          </p>
        </header>

        {/* Input area */}
        <ImageDropzone
          onImage={handleImage}
          imageDataUrl={imageDataUrl}
          onClear={handleClear}
        />

        {/* Convert button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleConvert}
            disabled={!imageDataUrl || loading}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg shadow transition-colors"
          >
            {loading ? "Converting…" : "Convert to Markdown"}
          </button>
        </div>

        {/* Output */}
        {markdown && (
          <div className="mt-8">
            <MarkdownOutput markdown={markdown} />
          </div>
        )}
      </div>
    </main>
  );
}

/**
 * Generates a mock markdown string from an image data URL.
 * In a real app this would call an OCR service.
 */
function generateMockMarkdown(dataUrl: string): string {
  // Extract a simple hash from the data URL to create variety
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
// recheck this
// fix later
