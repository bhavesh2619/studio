export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container max-w-4xl py-12 md:py-16">
        {children}
    </div>
  );
}
