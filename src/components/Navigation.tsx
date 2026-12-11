import { Link, NavLink } from 'react-router-dom'

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors hover:text-white ${isActive ? 'text-white' : 'text-zinc-400'}`

function Navigation() {
    return (
        <header className='flex items-center justify-between py-8'>
            <Link to='/' className='flex items-center gap-3 text-white'>
                <img
                    src={`${import.meta.env.BASE_URL}images/avatar.jpg`}
                    alt=''
                    className='h-9 w-9 rounded-full border border-zinc-800 object-cover'
                />
                <span className='font-medium'>Phuc Hung Nguyen</span>
            </Link>
            <nav className='flex gap-6 text-sm'>
                <NavLink to='/' end className={linkClass}>
                    About
                </NavLink>
                <NavLink to='/blogs' className={linkClass}>
                    Blog
                </NavLink>
            </nav>
        </header>
    )
}

export default Navigation
