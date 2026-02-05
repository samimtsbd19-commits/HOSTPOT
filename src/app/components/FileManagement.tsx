import { useState } from "react";
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  Download,
  Eye,
  X,
  Check,
} from "lucide-react";

interface UploadedFile {
  id: number;
  name: string;
  size: string;
  type: "logo" | "background" | "banner";
  url: string;
  uploadDate: string;
  isActive: boolean;
}

export function FileManagement() {
  const [files, setFiles] = useState<UploadedFile[]>([
    {
      id: 1,
      name: "skynity-logo.png",
      size: "45 KB",
      type: "logo",
      url: "",
      uploadDate: "2026-02-01",
      isActive: true,
    },
  ]);

  const [dragActive, setDragActive] = useState(false);
  const [previewFile, setPreviewFile] = useState<UploadedFile | null>(null);
  const [uploadType, setUploadType] = useState<"logo" | "background" | "banner">(
    "logo"
  );

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    // Mock file upload
    const newFile: UploadedFile = {
      id: Date.now(),
      name: file.name,
      size: `${(file.size / 1024).toFixed(2)} KB`,
      type: uploadType,
      url: URL.createObjectURL(file),
      uploadDate: new Date().toISOString().split("T")[0],
      isActive: false,
    };

    setFiles([...files, newFile]);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this file?")) {
      setFiles(files.filter((f) => f.id !== id));
    }
  };

  const handleSetActive = (id: number, type: string) => {
    setFiles(
      files.map((f) => ({
        ...f,
        isActive: f.id === id && f.type === type ? true : f.type === type ? false : f.isActive,
      }))
    );
  };

  const getFilesByType = (type: string) => files.filter((f) => f.type === type);

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          {/* Header */}
          <div className="bg-emerald-500 dark:bg-emerald-600 text-white px-6 py-4 rounded-t-lg">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Logo & File Management
            </h2>
          </div>

          <div className="p-6">
            {/* Upload Section */}
            <div className="mb-8">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Upload Type
                </label>
                <select
                  value={uploadType}
                  onChange={(e) =>
                    setUploadType(e.target.value as "logo" | "background" | "banner")
                  }
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="logo">Logo</option>
                  <option value="background">Background Image</option>
                  <option value="banner">Banner</option>
                </select>
              </div>

              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                    : "border-gray-300 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Drag and drop your file here, or
                </p>
                <label className="inline-block px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer">
                  Browse Files
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileInput}
                  />
                </label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Supported formats: PNG, JPG, SVG (Max 2MB)
                </p>
              </div>
            </div>

            {/* Files Grid by Type */}
            <div className="space-y-8">
              {/* Logos */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-blue-500" />
                  Logos ({getFilesByType("logo").length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {getFilesByType("logo").map((file) => (
                    <div
                      key={file.id}
                      className={`border-2 rounded-lg p-4 transition-all ${
                        file.isActive
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                          : "border-gray-200 dark:border-gray-700"
                      }`}
                    >
                      <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                        {file.url ? (
                          <img
                            src={file.url}
                            alt={file.name}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <ImageIcon className="w-12 h-12 text-gray-400 dark:text-gray-500" />
                        )}
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {file.size} • {file.uploadDate}
                      </p>
                      {file.isActive && (
                        <div className="mt-2 flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs">
                          <Check className="w-3 h-3" />
                          Active Logo
                        </div>
                      )}
                      <div className="flex gap-2 mt-3">
                        {!file.isActive && (
                          <button
                            onClick={() => handleSetActive(file.id, "logo")}
                            className="flex-1 px-3 py-1 bg-emerald-500 text-white rounded text-xs hover:bg-emerald-600 transition-colors"
                          >
                            Set Active
                          </button>
                        )}
                        <button
                          onClick={() => setPreviewFile(file)}
                          className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition-colors"
                          title="Preview"
                        >
                          <Eye className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(file.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Background Images */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-purple-500" />
                  Background Images ({getFilesByType("background").length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {getFilesByType("background").length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-sm col-span-full">
                      No background images uploaded yet
                    </p>
                  ) : (
                    getFilesByType("background").map((file) => (
                      <div
                        key={file.id}
                        className={`border-2 rounded-lg p-4 transition-all ${
                          file.isActive
                            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                            : "border-gray-200 dark:border-gray-700"
                        }`}
                      >
                        {/* Similar content as logos */}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Banners */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-amber-500" />
                  Banners ({getFilesByType("banner").length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getFilesByType("banner").length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-sm col-span-full">
                      No banners uploaded yet
                    </p>
                  ) : (
                    getFilesByType("banner").map((file) => (
                      <div
                        key={file.id}
                        className={`border-2 rounded-lg p-4 transition-all ${
                          file.isActive
                            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                            : "border-gray-200 dark:border-gray-700"
                        }`}
                      >
                        {/* Similar content */}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="bg-gray-800 dark:bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-semibold">{previewFile.name}</h3>
              <button
                onClick={() => setPreviewFile(null)}
                className="text-white hover:bg-gray-700 rounded p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex items-center justify-center bg-gray-100 dark:bg-gray-700 min-h-96">
              {previewFile.url ? (
                <img
                  src={previewFile.url}
                  alt={previewFile.name}
                  className="max-w-full max-h-[70vh] object-contain"
                />
              ) : (
                <ImageIcon className="w-24 h-24 text-gray-400 dark:text-gray-500" />
              )}
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-2">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
