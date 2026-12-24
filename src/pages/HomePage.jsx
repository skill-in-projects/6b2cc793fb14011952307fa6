import { Link } from 'react-router-dom'

const screens = [
  { to: '/board', title: 'Stage board', text: 'Each manuscript from submission to signed contract.' },
  { to: '/forecast', title: 'Forecast', text: 'The advances likely to close.' },
  { to: '/stalled', title: 'Stalled', text: 'Editors who have gone quiet.' },
  { to: '/rules', title: 'Rules', text: 'What a deal needs to enter each stage.' },
]

export default function HomePage() {
  return (
    <section>
      <div className="hero">
        <h1>Manuscript Deal Board</h1>
        <p>
          Follow every manuscript you send to publishers, from the first submission to a signed
          contract. See which deals are moving and which editors have gone quiet.
        </p>
      </div>

      <div className="cards">
        {screens.map(screen => (
          <Link key={screen.to} to={screen.to} className="tile">
            <h2>{screen.title}</h2>
            <p>{screen.text}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
