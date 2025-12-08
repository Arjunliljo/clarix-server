export default function Home() {
  return (
    <section className="space-y-4">
      <p className="text-sm uppercase tracking-[0.25rem] text-blue-700">
        Dummy Home Message
      </p>
      <h1 className="text-4xl font-bold text-gray-900">
        Welcome to Clarix Education
      </h1>
      <p className="max-w-2xl text-lg text-gray-600">
        This is a placeholder home page. Use the navigation above to explore the
        demo routes while we build out the full experience.
      </p>
      <div className="rounded-lg border border-dashed border-blue-200 bg-blue-50 p-4 text-blue-900">
        Everything you see here is temporary content to verify routing works
        end-to-end.
      </div>
    </section>
  );
}
