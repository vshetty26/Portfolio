import { Link } from 'react-router-dom'
import { Container } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <main className="relative z-[1] py-28 text-center">
      <title>Page not found</title>
      <Container>
        <h1 className="font-display text-[clamp(40px,7vw,80px)] leading-none">No such case on file</h1>
        <Link to="/" className="link-pencil mt-8 inline-block text-[18px]">← Back to the front page</Link>
      </Container>
    </main>
  )
}
