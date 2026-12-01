import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type BlogArticleContentProps = {
  content: string;
};

export default function BlogArticleContent({
  content,
}: BlogArticleContentProps) {
  return (
    <div
      className="prose prose-invert prose-zinc
      max-w-none
      prose-headings:font-semibold
      prose-headings:tracking-tight
      prose-headings:text-zinc-100
      prose-p:text-zinc-300
      prose-p:leading-8
      prose-li:text-zinc-300
      prose-a:text-emerald-400
      prose-strong:text-zinc-100
      prose-code:text-emerald-400
      prose-pre:border
      prose-pre:border-zinc-800
      prose-pre:bg-[#141517]
      prose-blockquote:border-emerald-500/40
      prose-hr:border-zinc-800
      prose-img:rounded-xl
      prose-table:my-0
      prose-th:bg-zinc-900
      prose-th:px-4
      prose-th:py-3
      prose-th:text-left
      prose-th:text-zinc-100
      prose-td:px-4
      prose-td:py-3
      prose-td:text-zinc-300
      prose-tr:border-zinc-800"
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-sm">{children}</table>
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
