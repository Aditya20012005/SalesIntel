import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  return (
    <div className={`prose prose-slate prose-sm md:prose-base max-w-none ${className}`}>
      <ReactMarkdown
        components={{
          // Override specific elements for custom styling if needed
          blockquote: ({node, ...props}) => (
            <blockquote className="border-l-4 border-teal-500 bg-teal-50 py-2 px-4 rounded-r-lg italic text-gray-700 my-4 not-italic" {...props} />
          ),
          h3: ({node, ...props}) => (
            <h3 className="text-xl font-bold text-[#003f5c] mt-6 mb-3" {...props} />
          ),
          h4: ({node, ...props}) => (
            <h4 className="text-lg font-bold text-teal-700 mt-4 mb-2" {...props} />
          ),
          strong: ({node, ...props}) => (
            <strong className="font-bold text-gray-900" {...props} />
          ),
          ul: ({node, ...props}) => (
            <ul className="list-disc list-outside ml-5 space-y-1" {...props} />
          ),
          li: ({node, ...props}) => (
             <li className="pl-1" {...props} />
          ),
          p: ({node, ...props}) => (
            <p className="mb-4 leading-relaxed text-gray-700" {...props} />
          ),
          hr: ({node, ...props}) => (
            <hr className="border-gray-200 my-8" {...props} />
          )
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};