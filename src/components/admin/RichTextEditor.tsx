"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Minus,
  Link as LinkIcon,
  Unlink,
  Image as ImageIcon,
  Undo2,
  Redo2,
  Loader2,
} from "lucide-react";
import { uploadMediaAction } from "@/lib/actions/media";
import { useToast } from "@/components/admin/toast";

interface RichTextEditorProps {
  initialHtml: string;
  onChange: (html: string) => void;
  ariaLabel?: string;
}

export default function RichTextEditor({
  initialHtml,
  onChange,
  ariaLabel,
}: RichTextEditorProps) {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] } }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: { rel: "noopener noreferrer" },
      }),
      Image.configure({ allowBase64: false }),
      Placeholder.configure({ placeholder: "Write the article content here..." }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        "aria-label": ariaLabel ?? "Article content",
        role: "textbox",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor: e }) => onChange(e.getHTML()),
  });

  useEffect(() => {
    return () => editor?.destroy();
  }, [editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL (https://... or /path)", previous ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    if (!/^https?:\/\//.test(url) && !url.startsWith("/") && !url.startsWith("mailto:")) {
      showToast("error", "Links must start with https://, /, or mailto:");
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor, showToast]);

  const triggerFileSelect = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleImageUpload = useCallback(
    async (file: File) => {
      if (!editor) return;
      setUploading(true);
      try {
        const formData = new FormData();
        formData.set("file", file);
        const result = await uploadMediaAction(formData);
        if (result.ok && result.url) {
          const alt = window.prompt("Describe this image (alt text)", "") ?? "";
          editor.chain().focus().setImage({ src: result.url, alt }).run();
          showToast("success", "Image inserted.");
        } else {
          showToast("error", result.message ?? "Upload failed.");
        }
      } catch {
        showToast("error", "Upload failed. Please try again.");
      } finally {
        setUploading(false);
      }
    },
    [editor, showToast]
  );

  if (!editor) {
    return (
      <div className="adm-rte">
        <div className="adm-rte-content">
          <div className="adm-skeleton" style={{ height: 280 }} />
        </div>
      </div>
    );
  }

  const btn = (
    label: string,
    icon: React.ReactNode,
    onClick: () => void,
    active = false,
    disabled = false
  ) => (
    <button
      type="button"
      className={`adm-rte-btn ${active ? "active" : ""}`}
      onClick={onClick}
      aria-label={label}
      title={label}
      disabled={disabled}
      aria-pressed={active}
    >
      {icon}
    </button>
  );

  return (
    <div className="adm-rte">
      <div className="adm-rte-toolbar" role="toolbar" aria-label="Text formatting">
        {btn("Bold", <Bold size={15} />, () => editor.chain().focus().toggleBold().run(), editor.isActive("bold"))}
        {btn("Italic", <Italic size={15} />, () => editor.chain().focus().toggleItalic().run(), editor.isActive("italic"))}
        {btn("Strikethrough", <Strikethrough size={15} />, () => editor.chain().focus().toggleStrike().run(), editor.isActive("strike"))}
        <span className="adm-rte-divider" aria-hidden />
        {btn("Heading 2", <Heading2 size={15} />, () => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive("heading", { level: 2 }))}
        {btn("Heading 3", <Heading3 size={15} />, () => editor.chain().focus().toggleHeading({ level: 3 }).run(), editor.isActive("heading", { level: 3 }))}
        <span className="adm-rte-divider" aria-hidden />
        {btn("Bullet list", <List size={15} />, () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"))}
        {btn("Numbered list", <ListOrdered size={15} />, () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"))}
        {btn("Blockquote", <Quote size={15} />, () => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote"))}
        {btn("Horizontal rule", <Minus size={15} />, () => editor.chain().focus().setHorizontalRule().run())}
        <span className="adm-rte-divider" aria-hidden />
        {btn("Add link", <LinkIcon size={15} />, setLink, editor.isActive("link"))}
        {btn("Remove link", <Unlink size={15} />, () => editor.chain().focus().unsetLink().run(), false, !editor.isActive("link"))}
        <button
          type="button"
          className="adm-rte-btn"
          onClick={triggerFileSelect}
          aria-label="Insert image"
          title="Insert image"
          disabled={uploading}
        >
          {uploading ? <Loader2 size={15} className="adm-spin" /> : <ImageIcon size={15} />}
        </button>
        <span className="adm-rte-divider" aria-hidden />
        {btn("Undo", <Undo2 size={15} />, () => editor.chain().focus().undo().run(), false, !editor.can().undo())}
        {btn("Redo", <Redo2 size={15} />, () => editor.chain().focus().redo().run(), false, !editor.can().redo())}
      </div>
      <div className="adm-rte-content">
        <EditorContent editor={editor} />
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="adm-visually-hidden"
        aria-label="Upload image into content"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleImageUpload(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}
