import { useState } from "react";
import {
  Layout,
  Type,
  Image as ImageIcon,
  Square,
  Eye,
  Code,
  Save,
  Undo,
  Redo,
  Trash2,
  Copy,
  Plus,
} from "lucide-react";

interface TemplateElement {
  id: string;
  type: "text" | "image" | "button" | "input" | "container";
  content: string;
  styles: {
    position?: { x: number; y: number };
    size?: { width: string; height: string };
    backgroundColor?: string;
    textColor?: string;
    fontSize?: string;
    fontWeight?: string;
    borderRadius?: string;
    padding?: string;
  };
}

export function TemplateEditor() {
  const [elements, setElements] = useState<TemplateElement[]>([
    {
      id: "title",
      type: "text",
      content: "SKYNITY WiFi Portal",
      styles: {
        fontSize: "32px",
        fontWeight: "bold",
        textColor: "#ffffff",
        position: { x: 50, y: 20 },
      },
    },
  ]);

  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [canvasSettings, setCanvasSettings] = useState({
    backgroundColor: "#10b981",
    width: "400px",
    height: "600px",
  });

  const addElement = (type: TemplateElement["type"]) => {
    const newElement: TemplateElement = {
      id: `element-${Date.now()}`,
      type,
      content:
        type === "text"
          ? "Text"
          : type === "button"
          ? "Button"
          : type === "input"
          ? ""
          : type === "image"
          ? "Image"
          : "Container",
      styles: {
        position: { x: 50, y: 50 },
        size: { width: "auto", height: "auto" },
        backgroundColor: type === "button" ? "#059669" : "transparent",
        textColor: "#ffffff",
        fontSize: "16px",
        borderRadius: "8px",
        padding: "12px 24px",
      },
    };

    setElements([...elements, newElement]);
    setSelectedElement(newElement.id);
  };

  const updateElement = (id: string, updates: Partial<TemplateElement>) => {
    setElements(
      elements.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const deleteElement = (id: string) => {
    setElements(elements.filter((el) => el.id !== id));
    if (selectedElement === id) setSelectedElement(null);
  };

  const duplicateElement = (id: string) => {
    const element = elements.find((el) => el.id === id);
    if (element) {
      const newElement = {
        ...element,
        id: `element-${Date.now()}`,
        styles: {
          ...element.styles,
          position: element.styles.position
            ? {
                x: element.styles.position.x + 20,
                y: element.styles.position.y + 20,
              }
            : { x: 50, y: 50 },
        },
      };
      setElements([...elements, newElement]);
    }
  };

  const generateHTML = () => {
    return `<!DOCTYPE html>
<html>
<head>
  <title>SKYNITY Portal</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: Arial, sans-serif;
    }
    .portal-container {
      background-color: ${canvasSettings.backgroundColor};
      width: ${canvasSettings.width};
      height: ${canvasSettings.height};
      position: relative;
    }
    ${elements
      .map(
        (el) => `
    .element-${el.id} {
      position: absolute;
      left: ${el.styles.position?.x || 0}px;
      top: ${el.styles.position?.y || 0}px;
      color: ${el.styles.textColor};
      font-size: ${el.styles.fontSize};
      font-weight: ${el.styles.fontWeight || "normal"};
      background-color: ${el.styles.backgroundColor};
      border-radius: ${el.styles.borderRadius};
      padding: ${el.styles.padding};
    }`
      )
      .join("")}
  </style>
</head>
<body>
  <div class="portal-container">
    ${elements
      .map(
        (el) => `
    <${el.type === "input" ? "input" : el.type === "button" ? "button" : "div"} class="element-${el.id}">
      ${el.type !== "input" ? el.content : ""}
    </${el.type === "input" ? "input" : el.type === "button" ? "button" : "div"}>`
      )
      .join("")}
  </div>
</body>
</html>`;
  };

  const selected = elements.find((el) => el.id === selectedElement);

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Top Toolbar */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="px-6 py-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Layout className="w-5 h-5 text-emerald-500" />
              Template Editor
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowCode(!showCode)}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
              >
                <Code className="w-4 h-4" />
                {showCode ? "Hide" : "Show"} Code
              </button>
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                {previewMode ? "Edit" : "Preview"}
              </button>
              <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Template
              </button>
            </div>
          </div>

          {!previewMode && (
            <div className="px-6 py-3 flex items-center gap-2 bg-gray-50 dark:bg-gray-900">
              <button
                onClick={() => addElement("text")}
                className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <Type className="w-4 h-4" />
                Text
              </button>
              <button
                onClick={() => addElement("image")}
                className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <ImageIcon className="w-4 h-4" />
                Image
              </button>
              <button
                onClick={() => addElement("button")}
                className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <Square className="w-4 h-4" />
                Button
              </button>
              <button
                onClick={() => addElement("input")}
                className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Input
              </button>
              <div className="flex-1"></div>
              <button className="p-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Undo className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Redo className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Canvas */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex justify-center">
                <div
                  className="relative border-2 border-dashed border-gray-300 dark:border-gray-600 overflow-hidden"
                  style={{
                    width: canvasSettings.width,
                    height: canvasSettings.height,
                    backgroundColor: canvasSettings.backgroundColor,
                  }}
                >
                  {elements.map((element) => (
                    <div
                      key={element.id}
                      className={`absolute cursor-move ${
                        selectedElement === element.id && !previewMode
                          ? "ring-2 ring-blue-500"
                          : ""
                      }`}
                      style={{
                        left: element.styles.position?.x || 0,
                        top: element.styles.position?.y || 0,
                        color: element.styles.textColor,
                        fontSize: element.styles.fontSize,
                        fontWeight: element.styles.fontWeight,
                        backgroundColor: element.styles.backgroundColor,
                        borderRadius: element.styles.borderRadius,
                        padding: element.styles.padding,
                      }}
                      onClick={() => !previewMode && setSelectedElement(element.id)}
                    >
                      {element.type === "text" && <div>{element.content}</div>}
                      {element.type === "button" && (
                        <button className="cursor-pointer">{element.content}</button>
                      )}
                      {element.type === "input" && (
                        <input
                          placeholder={element.content || "Input field"}
                          className="px-3 py-2 border border-white/30 rounded bg-white/20 text-white placeholder-white/70"
                        />
                      )}
                      {element.type === "image" && (
                        <div className="w-24 h-24 bg-white/20 rounded flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-white/70" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Properties Panel */}
          {!previewMode && (
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Properties
                </h3>

                {!selectedElement ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Background Color
                      </label>
                      <input
                        type="color"
                        value={canvasSettings.backgroundColor}
                        onChange={(e) =>
                          setCanvasSettings({
                            ...canvasSettings,
                            backgroundColor: e.target.value,
                          })
                        }
                        className="w-full h-10 rounded border border-gray-300 dark:border-gray-600"
                      />
                    </div>
                  </div>
                ) : selected ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {selected.type}
                      </span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => duplicateElement(selected.id)}
                          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                          title="Duplicate"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteElement(selected.id)}
                          className="p-1 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-500 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Content
                      </label>
                      <input
                        type="text"
                        value={selected.content}
                        onChange={(e) =>
                          updateElement(selected.id, { content: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Font Size
                      </label>
                      <input
                        type="text"
                        value={selected.styles.fontSize}
                        onChange={(e) =>
                          updateElement(selected.id, {
                            styles: { ...selected.styles, fontSize: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Text Color
                      </label>
                      <input
                        type="color"
                        value={selected.styles.textColor}
                        onChange={(e) =>
                          updateElement(selected.id, {
                            styles: { ...selected.styles, textColor: e.target.value },
                          })
                        }
                        className="w-full h-10 rounded border border-gray-300 dark:border-gray-600"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Background Color
                      </label>
                      <input
                        type="color"
                        value={selected.styles.backgroundColor}
                        onChange={(e) =>
                          updateElement(selected.id, {
                            styles: {
                              ...selected.styles,
                              backgroundColor: e.target.value,
                            },
                          })
                        }
                        className="w-full h-10 rounded border border-gray-300 dark:border-gray-600"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </div>

        {/* Code View */}
        {showCode && (
          <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Generated HTML
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{generateHTML()}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
