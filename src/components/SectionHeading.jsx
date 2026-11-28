function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-12">
      <p
        className="mb-3 text-sm font-medium uppercase tracking-[0.2em]"
        style={{ color: "var(--muted)" }}
      >
        {label}
      </p>

      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>

      {description && (
        <p
          className="mt-4 max-w-xl leading-7"
          style={{ color: "var(--muted)" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;