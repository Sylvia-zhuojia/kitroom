import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { CloudUpload, FileCheck2, X } from "lucide-react";

export function DropArea({ onFile }: { onFile?: (file: File) => void }) {
  const [file, set] = useState<File>();
  const [error, message] = useState("");
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    maxSize: 10 * 1024 ** 2,
    onDrop: ([selected]) => {
      set(selected);
      message(selected ? "" : "请选择单个 10 MB 以内的文件");
      if (selected) onFile?.(selected);
    },
  });
  return (
    <div className="kr-drop">
      {file ? (
        <div>
          <FileCheck2 />
          <strong>{file.name}</strong>
          <small>{(file.size / 1024).toFixed(1)} KB · 仅本地预览</small>
          <button aria-label="移除文件" onClick={() => set(undefined)}>
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps({ role: "button", "aria-label": "选择本地文件" })}
        >
          <input {...getInputProps()} />
          <CloudUpload size={29} />
          <strong>
            {isDragActive ? "松开以选择文件" : "拖放文件或点击选择"}
          </strong>
          <small role="status">{error || "仅限本地 · 最大 10 MB"}</small>
        </div>
      )}
    </div>
  );
}
