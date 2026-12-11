import { experienceData } from '@/data/about'
import Section from './Section'

function Experience() {
    return (
        <Section title='Experience'>
            <div className='space-y-10'>
                {experienceData.map((item, index) => (
                    <div key={index} className='grid gap-2 sm:grid-cols-4 sm:gap-6'>
                        <div className='text-sm text-zinc-500'>{item.timeline}</div>
                        <div className='sm:col-span-3'>
                            <div className='font-semibold text-white'>
                                {item.title}, {item.companyName}
                            </div>
                            <ul className='mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-zinc-400'>
                                {item.achievements.map((achievement, i) => (
                                    <li key={i}>{achievement}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    )
}

export default Experience
