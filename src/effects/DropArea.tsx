import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import {
  CloudUpload,
  Images,
  FileText,
  Clipboard,
  FileSpreadsheet,
  UserRound,
  Files,
  X,
} from "lucide-react";
const modes = {
  avatar: [UserRound, "选择头像", "PNG / JPG · 2 MB"],
  batch: [Files, "批量添加文件", "最多 3 个 · 每个 10 MB"],
  pdf: [FileText, "拖入 PDF 文档", "仅限 PDF · 10 MB"],
  paste: [Clipboard, "点击选择或粘贴截图", "聚焦后按 ⌘ / Ctrl + V"],
  csv: [FileSpreadsheet, "导入表格", "CSV 首行预览 · 1 MB"],
  gallery: [Images, "添加图片", "最多 3 张 · 每张 10 MB"],
  progress: [CloudUpload, "模拟上传", "仅限本地 · 10 MB"],
} as const;
function ImagePreview({ file }: { file: File }) {
  const [url, set] = useState("");
  useEffect(() => {
    const path = URL.createObjectURL(file);
    set(path);
    return () => URL.revokeObjectURL(path);
  }, [file]);
  return <img src={url || undefined} alt={file.name} />;
}
export function DropArea({
  preset = "avatar",
}: {
  preset?: keyof typeof modes;
}) {
  const [Icon, label, limit] = modes[preset];
  const [files, set] = useState<File[]>([]);
  const [error, warn] = useState("");
  const [header, read] = useState("");
  const [pct, update] = useState(0);
  const image = ["avatar", "gallery", "paste"].includes(preset);
  const multiple = preset === "batch" || preset === "gallery";
  const size = preset === "avatar" ? 2 : preset === "csv" ? 1 : 10;
  const { getInputProps, getRootProps, isDragActive } = useDropzone({
    multiple,
    maxFiles: multiple ? 3 : 1,
    maxSize: size * 1024 ** 2,
    accept:
      preset === "pdf"
        ? { "application/pdf": [".pdf"] }
        : preset === "csv"
          ? { "text/csv": [".csv"] }
          : preset === "avatar"
            ? { "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"] }
            : image
              ? { "image/*": [] }
              : undefined,
    onDrop: (ok, bad) => {
      set(ok);
      update(0);
      read("");
      const code = bad[0]?.errors[0]?.code;
      warn(
        code === "file-too-large"
          ? "超出 " + size + " MB 上限"
          : code === "too-many-files"
            ? "最多选择 " + (multiple ? 3 : 1) + " 个"
            : code
              ? "文件格式不支持"
              : "",
      );
    },
  });
  useEffect(() => {
    if (!files.length || preset !== "csv") return;
    let live = true;
    files[0]
      .text()
      .then((text) => {
        if (live) read(text.split(/\r?\n/)[0] || "首行为空");
      })
      .catch(() => {
        if (live) warn("读取失败");
      });
    return () => {
      live = false;
    };
  }, [files, preset]);
  useEffect(() => {
    if (!files.length || preset !== "progress" || pct === 100) return;
    const id = setTimeout(() => update(pct + 5), 170);
    return () => clearTimeout(id);
  }, [files, preset, pct]);
  return (
    <div className="fx uploads" data-view={preset}>
      <div {...getRootProps({ role: "button", "aria-label": label })}>
        <input {...getInputProps()} />
        {preset === "avatar" && files.length ? (
          <ImagePreview file={files[0]} />
        ) : (
          <Icon size={23} />
        )}
        <b>{isDragActive ? "松开文件" : label}</b>
        <small>{limit}</small>
      </div>
      {error && <small role="alert">{error}</small>}
      <div className="file-list">
        {files.map((file, i) => (
          <div key={i}>
            {image && preset !== "avatar" ? (
              <ImagePreview file={file} />
            ) : (
              <span>
                {file.name} · {(file.size / 1024).toFixed(1)} KB
              </span>
            )}
            <button
              aria-label={"移除 " + file.name}
              onClick={() => {
                set(files.filter((f) => f !== file));
                read("");
              }}
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
      {header && <code>{header}</code>}
      {preset === "progress" && files.length > 0 && (
        <div>
          <progress max="100" value={pct} />
          {pct === 100 ? "模拟完成" : pct + "% · 点叉号取消"}
        </div>
      )}
    </div>
  );
}
