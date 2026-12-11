import { ReactNode } from 'react'

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className='text-left'>
            <h2 className='mb-6 text-sm font-semibold uppercase tracking-wider text-zinc-500'>
                {title}
            </h2>
            {children}
        </section>
    )
}

export default Section
