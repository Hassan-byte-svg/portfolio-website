import { Link } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'
import { site } from '../data/content'

/**
 * Site chrome — brand + theme only.
 * Primary menu links are intentionally hidden per site request.
 */
export function Navbar() {
  return (
    <header className="relative z-30">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="label-nav text-ink">
          {site.name}
        </Link>
        <ThemeToggle compact />
      </div>
    </header>
  )
}
