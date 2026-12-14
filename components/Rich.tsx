import { Fragment } from "react";

/** `**kalın**` işaretini <strong>'a çevirir; başka biçim yok. */
export default function Rich({ text, strongClass }: { text: string; strongClass?: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={strongClass}>
            {p}
          </strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
