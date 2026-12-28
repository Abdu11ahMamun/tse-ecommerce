// Placeholder for a screen that is not built yet. `source` is the matching view in the reference template.
export default function ScreenStub({ title, source }: { title: string; source: string }) {
  return (
    <section className="mx-auto max-w-[1512px] p-4">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm opacity-60">To build from: {source}</p>
    </section>
  );
}
