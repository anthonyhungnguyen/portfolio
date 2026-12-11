import { Github, Linkedin, Mail } from 'lucide-react'

const links = [
    { href: 'mailto:anthonyhungnguyen276@gmail.com', label: 'Email', Icon: Mail },
    { href: 'https://github.com/anthonyhungnguyen', label: 'GitHub', Icon: Github },
    { href: 'https://www.linkedin.com/in/anthonynguyen276/', label: 'LinkedIn', Icon: Linkedin },
]

function Footer() {
    return (
        <footer className='mt-16 flex items-center justify-between border-t border-zinc-800 py-8 text-sm text-zinc-500'>
            <span>© {new Date().getFullYear()} Phuc Hung Nguyen</span>
            <div className='flex gap-4'>
                {links.map(({ href, label, Icon }) => (
                    <a
                        key={label}
                        href={href}
                        aria-label={label}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-zinc-400 transition-colors hover:text-white'
                    >
                        <Icon className='h-5 w-5' />
                    </a>
                ))}
            </div>
        </footer>
    )
}

export default Footer
