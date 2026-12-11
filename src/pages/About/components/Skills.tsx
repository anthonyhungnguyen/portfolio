import { skillData } from '@/data/about'
import Section from './Section'

function Skills() {
    return (
        <Section title='Skills'>
            <dl className='grid gap-x-6 gap-y-3 text-sm sm:grid-cols-4'>
                {Object.entries(skillData).map(([category, items]) => (
                    <div key={category} className='contents'>
                        <dt className='text-zinc-500'>{category}</dt>
                        <dd className='text-zinc-300 sm:col-span-3'>{items.join(', ')}</dd>
                    </div>
                ))}
            </dl>
        </Section>
    )
}

export default Skills
