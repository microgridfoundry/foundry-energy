/** Every mention of Simtricity links to simtricity.ai (see CLAUDE.md, Links). */
export default function SimtricityLink(
  { children = "Simtricity" }: { children?: string },
) {
  return (
    <a
      href="https://simtricity.ai"
      className="underline underline-offset-4 hover:opacity-80"
    >
      {children}
    </a>
  );
}
