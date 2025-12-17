export default function ContentWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`w-full max-w-[1406px] mx-auto px-2 mt-10 ${className}`}>{children}</div>
  );
}
