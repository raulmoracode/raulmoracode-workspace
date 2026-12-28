export const WORKSPACE_TITLE_FONT_SIZE = "clamp(2rem, min(12vw, 17vh), 6rem)";

export function WorkspaceTitle() {
  return (
    <h1
      data-testid="workspace-title"
      style={{ fontSize: WORKSPACE_TITLE_FONT_SIZE }}
      className="pointer-events-none skew-y-12 text-center font-semibold leading-none tracking-tight text-[var(--clr-main)]"
    >
      <span className="block">raulmoracode</span>
      <span className="block">workspace</span>
    </h1>
  );
}
