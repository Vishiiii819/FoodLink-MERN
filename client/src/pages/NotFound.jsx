import { Link } from 'react-router-dom';

export default function NotFound() {
  return <main className="not-found page-width"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>Looks like this page took another route.</h1><p>The page may have moved or the address may be incorrect.</p><Link className="button button-primary" to="/">Return home</Link></main>;
}
