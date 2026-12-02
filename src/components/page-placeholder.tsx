type PagePlaceholderProps = {
  heading: string;
  /** What the page will show once it is built */
  summary: string;
};

/** The heading and a short note for a page whose content is not built yet. */
export const PagePlaceholder = ({ heading, summary }: PagePlaceholderProps) => {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">{heading}</h1>
      <p className="mt-4 text-stone-300">{summary}</p>
    </article>
  );
};
