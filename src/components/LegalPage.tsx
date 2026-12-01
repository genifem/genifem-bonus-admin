import { Lockup } from "@/components/Brand";

/**
 * The frame of the public legal pages on the bare domain (stars.genifem.com/privacy and
 * /delete-account), which the app stores link to: the lockup, then the text in one readable
 * column. They are in English only: the stores review them in English, and a policy is one
 * text, not a translation that could drift from it.
 */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  /** When the text last changed, as shown: "December 1, 2026". */
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-background">
      <header className="mx-auto w-full max-w-180 px-5 pt-6 lg:px-8 lg:pt-10">
        <Lockup name="Crew Stars" />
      </header>
      <main className="mx-auto w-full max-w-180 flex-1 px-5 pb-20 pt-8 lg:px-8">
        <article className="rounded-2xl border border-border bg-surface-raised p-6 leading-relaxed lg:p-10 [&_a]:font-bold [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-black [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          <h1 className="text-balance text-3xl font-black leading-tight tracking-tight">{title}</h1>
          <p className="text-muted">Last updated {updated}</p>
          {children}
        </article>
      </main>
    </div>
  );
}
