import { NavLink } from 'react-router-dom'

export default function Header({ title }) {
  return (
    <header className="site-header">
      <div className="site-logo">{title}</div>
      <nav className="site-nav">
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/recipes" end>레시피 목록</NavLink>
        <NavLink to="/recipes/new">레시피 등록</NavLink>
        <NavLink to="/about">카페 소개</NavLink>
      </nav>
    </header>
  )
}
