'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect } from 'react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  error?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
  maxLength,
  error,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
    ],
    content: value || '',
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      const plainText = editor.getText();
      
      if (maxLength && plainText.length > maxLength) {
        return;
      }
      
      onChange(html);
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none focus:outline-none min-h-[200px] px-4 py-3 text-[#2d2d2d] placeholder:text-[#999999] [&_p]:mb-2 [&_p:last-child]:mb-0 [&_h1]:text-xl [&_h1]:font-semibold [&_h1]:mb-2 [&_h1]:mt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:mb-2 [&_h2]:mt-3 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mb-2 [&_h3]:mt-2 [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:mb-2 [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:mb-2 [&_li]:mb-1 [&_strong]:font-semibold',
        placeholder: placeholder || 'Enter description...',
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '');
    }
  }, [value, editor]);

  if (!editor) {
    return null;
  }

  const plainTextLength = editor.getText().length;

  return (
    <div>
      <div className="border-2 border-[#E5E5E5] focus-within:border-[#D89E28] transition-colors bg-white">
        <div className="border-b border-[#E5E5E5] px-2 py-1.5 flex gap-1 flex-wrap">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('bold') ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('italic') ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            <em>I</em>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('paragraph') ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            P
          </button>
          <div className="w-px bg-[#E5E5E5] mx-1" />
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('heading', { level: 1 }) ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            H1
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('heading', { level: 2 }) ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('heading', { level: 3 }) ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            H3
          </button>
          <div className="w-px bg-[#E5E5E5] mx-1" />
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('bulletList') ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            •
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors ${
              editor.isActive('orderedList') ? 'bg-[#D89E28]/10 border-[#D89E28]' : ''
            }`}
          >
            1.
          </button>
          <div className="w-px bg-[#E5E5E5] mx-1" />
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ↶
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="px-3 py-1 text-sm border border-[#E5E5E5] hover:bg-[#FDF9F2] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ↷
          </button>
        </div>
        <EditorContent editor={editor} />
      </div>
      {maxLength && (
        <div className="mt-1 text-xs text-[#666666] text-right font-light">
          {plainTextLength}/{maxLength} characters
        </div>
      )}
      {error && <p className="text-sm text-red-400 font-light mt-1">{error}</p>}
    </div>
  );
}

