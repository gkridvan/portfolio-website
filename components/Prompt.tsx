/** Terminal satırı: `ridvan@liege:~$ komut` */
export default function Prompt({
  cmd,
  as: Tag = "h2",
  id,
  cursor,
}: {
  cmd: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  cursor?: boolean;
}) {
  return (
    <Tag id={id} className="scroll-mt-20 text-sm sm:text-base font-normal">
      <span className="text-[var(--green)]">ridvan@liege</span>
      <span className="text-[var(--muted)]">:</span>
      <span className="text-[var(--blue)]">~</span>
      <span className="text-[var(--muted)]">$ </span>
      <span className={`text-[var(--fg)] ${cursor ? "cursor" : ""}`}>{cmd}</span>
    </Tag>
  );
}
