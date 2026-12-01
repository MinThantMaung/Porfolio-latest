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
      prose-img:rounded-xl"
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
