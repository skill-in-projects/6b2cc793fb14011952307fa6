export default function ComingSoonPage({ title, text }) {
  return (
    <section>
      <h1>{title}</h1>
      <p className="muted">{text}</p>
      <div className="panel">
        <p className="muted">Coming soon.</p>
      </div>
    </section>
  )
}
