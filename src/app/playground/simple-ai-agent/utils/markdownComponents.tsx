import type { Components } from "react-markdown";

function htmlProps<T extends { node?: unknown }>(props: T): Omit<T, "node"> {
  const attributes = { ...props };
  delete attributes.node;
  return attributes;
}

export const markdownComponents: Components = {
  code: ({ className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || "");
    const isInline = !match;

    if (isInline) {
      return (
        <code
          className="bg-neutral-100 dark:bg-neutral-800 px-1 py-0.5 rounded-sm text-sm font-mono text-[#ff6b6b] dark:text-[#ff6b6b]"
          {...htmlProps(props)}
        >
          {children}
        </code>
      );
    }

    return (
      <code className={className} {...htmlProps(props)}>
        {children}
      </code>
    );
  },
  pre: ({ children, ...props }) => (
    <pre
      className="bg-neutral-900 dark:bg-neutral-800 rounded-lg p-4 overflow-x-auto my-3 border-2 border-neutral-700 dark:border-accent-green"
      {...htmlProps(props)}
    >
      {children}
    </pre>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="border-l-4 border-accent-green pl-4 py-2 my-3 bg-neutral-50 dark:bg-accent-green/10 italic"
      {...htmlProps(props)}
    >
      {children}
    </blockquote>
  ),
  h1: ({ children, ...props }) => (
    <h1
      className="text-xl font-bold mb-3 mt-4 text-neutral-900 dark:text-[#e0e0e0]"
      {...htmlProps(props)}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      className="text-lg font-bold mb-2 mt-3 text-neutral-900 dark:text-[#e0e0e0]"
      {...htmlProps(props)}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      className="text-base font-bold mb-2 mt-3 text-neutral-900 dark:text-[#e0e0e0]"
      {...htmlProps(props)}
    >
      {children}
    </h3>
  ),
  ul: ({ children, ...props }) => (
    <ul className="list-disc pl-6 my-2 space-y-1" {...htmlProps(props)}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol className="list-decimal pl-6 my-2 space-y-1" {...htmlProps(props)}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="mb-1" {...htmlProps(props)}>
      {children}
    </li>
  ),
  table: ({ children, ...props }) => (
    <div className="overflow-x-auto my-3">
      <table
        className="min-w-full border-2 border-neutral-300 dark:border-neutral-700"
        {...htmlProps(props)}
      >
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }) => (
    <th
      className="border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-neutral-100 dark:bg-neutral-800 font-semibold text-left"
      {...htmlProps(props)}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td
      className="border border-neutral-300 dark:border-neutral-700 px-3 py-2"
      {...htmlProps(props)}
    >
      {children}
    </td>
  ),
  a: ({ children, href, ...props }) => (
    <a
      href={href}
      className="text-accent-green dark:text-accent-green hover:text-[#00ff41] dark:hover:text-[#00ff41] underline"
      target="_blank"
      rel="noopener noreferrer"
      {...htmlProps(props)}
    >
      {children}
    </a>
  ),
  p: ({ children, ...props }) => (
    <p className="mb-2 leading-relaxed" {...htmlProps(props)}>
      {children}
    </p>
  ),
};
