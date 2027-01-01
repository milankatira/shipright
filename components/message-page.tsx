interface MessagePageProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function MessagePage({ title, description, children }: MessagePageProps) {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 max-w-sm text-muted-foreground">{description}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
