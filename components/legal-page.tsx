interface LegalPageProps {
  title: string;
  children: React.ReactNode;
}

export function LegalPage({ title, children }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 leading-7 text-muted-foreground sm:px-6 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:mt-1 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
      <h1 className="text-4xl font-bold tracking-tight text-foreground">{title}</h1>
      {children}
    </article>
  );
}
