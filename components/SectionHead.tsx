export function Eyebrow({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return <p className={`eyebrow${center ? " center" : ""}`}>{children}</p>;
}
