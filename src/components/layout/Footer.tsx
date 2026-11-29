export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[var(--dil-color-surface-subtle)] border-t border-[var(--dil-color-border)] py-4 text-[var(--dil-color-muted-text)] mx-auto"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} AidilDev. All rights reserved.</p>
      </div>
    </footer>
  );
}
