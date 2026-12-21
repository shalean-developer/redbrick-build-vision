import Link from "next/link";

type Props = { title: string; description: string; href: string; linkLabel: string };
export const BlogInlineCta = ({ title, description, href, linkLabel }: Props) => (
  <aside><p><strong>{title}</strong></p><p>{description}</p><p><Link href={href}>{linkLabel}</Link></p></aside>
);
