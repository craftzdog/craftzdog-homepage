type FooterProps = {
  copyrightYear: number;
};

/** The copyright line, bottom left. */
export const Footer = ({ copyrightYear }: FooterProps) => {
  return (
    <footer className="pointer-events-none fixed bottom-0 left-0 p-6 text-xs text-stone-300/60">
      &copy; {copyrightYear} Takuya Matsuyama. All Rights Reserved.
    </footer>
  );
};
