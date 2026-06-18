function SectionCard({ title, children, className = "" }) {
  return (
    <div
      className={`card-bracket bg-surface border border-line rounded-[3px] p-5 ${className}`}
    >
      {title && (
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-[10px] tracking-[0.12em] text-text-faint uppercase font-bold">
            {title}
          </span>
          <div className="flex-1 h-px bg-line" />
        </div>
      )}
      {children}
    </div>
  );
}

export default SectionCard;