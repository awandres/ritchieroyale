import type { PressItem } from "@/lib/site";

/** Pull quote per piece, credited and linked to the original article. */
export default function PressList({ items }: { items: PressItem[] }) {
  return (
    <div className="rr-press">
      {items.map((item) => (
        <div key={item.url}>
          <h4>{item.subject}</h4>
          <blockquote>
            <p>&ldquo;{item.quote}&rdquo;</p>
            <footer>
              &mdash; {item.author ? `${item.author}, ` : ""}
              <cite>{item.outlet}</cite>, {item.date}
              <br />
              <a href={item.url} target="_blank" rel="noreferrer">
                Read the full review
              </a>
            </footer>
          </blockquote>
        </div>
      ))}
    </div>
  );
}
