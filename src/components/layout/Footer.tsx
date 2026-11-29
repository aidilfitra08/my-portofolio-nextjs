export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[var(--dil-color-surface-subtle)] border-t border-[var(--dil-color-border)] py-6 text-[var(--dil-color-muted-text)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p>&copy; {new Date().getFullYear()} Aidil Fitra. All rights reserved.</p>
        <a
          href="#about-me"
          className="font-semibold text-[var(--dil-color-text)] hover:text-[var(--dil-color-primary-text)] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)] rounded-xs"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
