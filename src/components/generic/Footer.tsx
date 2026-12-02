import Link from "next/link";

export const Footer = (): JSX.Element => {
  return (
    <span className="fixed bottom-1 right-1 fric space-x-2 text-xs text-gray-400 opacity-30 hover:opacity-100 transition-opacity">
      <Link href="/privacy">privacy</Link>
      <span>·</span>
      <Link href="/terms">terms</Link>
      <span>·</span>
      <a
        href="https://kupfer.es"
        target="_blank"
        rel="noreferrer"
      >
        made with &#x2764;&#xfe0f; nico kupfer
      </a>
    </span>
  );
};
