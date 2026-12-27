export function PageHead({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="pagehead">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
      </div>
    </section>
  );
}
