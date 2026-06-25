import { useState } from "react";

import { Camera } from "./Camera";

import { recognizeText } from "../services/ocr";

import { parseGlassLabel } from "../services/parser";

import { items } from "../data/items";

export function Scanner() {
  const [logs, setLogs] = useState<string[]>([]);

  async function handleCapture(image: string) {
    const text = await recognizeText(image);

    console.log(text);

    const parsed = parseGlassLabel(text);

    if (!parsed) {
      setLogs((prev) => [...prev, "Etiqueta não reconhecida"]);

      return;
    }

    const found = items.find(
      (item) =>
        item.width === parsed.width &&
        item.height === parsed.height &&
        item.color === parsed.color &&
        item.thickness === parsed.thickness,
    );

    if (!found) {
      setLogs((prev) => [
        ...prev,
        `Recebido não listado:
       ${parsed.width}x${parsed.height}
       1`,
      ]);

      return;
    }

    found.received++;

    setLogs((prev) => [
      ...prev,

      `Recebido:
       ${found.width}x${found.height}
       (${found.received}/${found.quantity})`,
    ]);
  }

  return (
    <div className="space-y-4">
      <Camera onCapture={handleCapture} />

      <div className="bg-gray-100 p-4 rounded">
        {logs.map((log, index) => (
          <p key={index}>{log}</p>
        ))}
      </div>
    </div>
  );
}
