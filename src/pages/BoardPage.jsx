import { useEffect, useState } from 'react'
import { ApiError, createDeal, getDeals, moveDeal } from '../api.js'
import { STAGES } from '../stages.js'

const emptyForm = { title: '', author: '', publisher: '', advance: '' }

function money(amount) {
  return amount > 0 ? `$${amount.toLocaleString('en-US')}` : 'No offer yet'
}

// Shows the calm "resting" page when the database is over its limit, otherwise a short message
function report(err, setResting, setMessage) {
  if (err instanceof ApiError && err.code === 'database_resting') {
    setResting(true)
  } else {
    setMessage(err instanceof ApiError ? err.message : 'Could not reach the app right now. Please try again.')
  }
}

export default function BoardPage() {
  const [deals, setDeals] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')
  const [resting, setResting] = useState(false)

  useEffect(() => {
    getDeals()
      .then(setDeals)
      .catch(err => report(err, setResting, setMessage))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    try {
      const created = await createDeal({
        title: form.title,
        author: form.author,
        publisher: form.publisher,
        advanceAmount: Number(form.advance) || 0,
      })
      setDeals(current => [...current, created])
      setForm(emptyForm)
    } catch (err) {
      report(err, setResting, setMessage)
    }
  }

  async function handleMove(id, stage) {
    setMessage('')
    try {
      const updated = await moveDeal(id, stage)
      setDeals(current => current.map(deal => (deal.id === id ? updated : deal)))
    } catch (err) {
      report(err, setResting, setMessage)
    }
  }

  if (resting) {
    return <div className="resting">This app is resting and will be back soon.</div>
  }

  if (deals === null) {
    return <p className="muted">Loading the board…</p>
  }

  return (
    <section>
      <h1>Stage board</h1>
      <p className="muted">Every manuscript, grouped by the stage it has reached.</p>

      <form className="panel form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            required
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />
        </label>
        <label>
          Author
          <input
            required
            value={form.author}
            onChange={e => setForm({ ...form, author: e.target.value })}
          />
        </label>
        <label>
          Publisher
          <input
            value={form.publisher}
            onChange={e => setForm({ ...form, publisher: e.target.value })}
          />
        </label>
        <label>
          Advance ($)
          <input
            type="number"
            min="0"
            value={form.advance}
            onChange={e => setForm({ ...form, advance: e.target.value })}
          />
        </label>
        <button type="submit" className="button">
          Add manuscript
        </button>
        {message && <p className="notice">{message}</p>}
      </form>

      <div className="board">
        {STAGES.map(stage => {
          const stageDeals = deals.filter(deal => deal.stage === stage)
          return (
            <section key={stage} className="column">
              <header>
                <h2>{stage}</h2>
                <span className="count">{stageDeals.length}</span>
              </header>
              {stageDeals.map(deal => (
                <article key={deal.id} className="card">
                  <h3>{deal.title}</h3>
                  <p>
                    {deal.author}
                    {deal.publisher && ` · ${deal.publisher}`}
                  </p>
                  <p className="advance">{money(deal.advanceAmount)}</p>
                  <label>
                    Move to
                    <select value={deal.stage} onChange={e => handleMove(deal.id, e.target.value)}>
                      {STAGES.map(option => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                </article>
              ))}
              {stageDeals.length === 0 && <p className="muted">No deals here yet.</p>}
            </section>
          )
        })}
      </div>
    </section>
  )
}
