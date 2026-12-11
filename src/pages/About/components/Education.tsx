import { educationData } from '@/data/about'
import Section from './Section'

function Education() {
    return (
        <Section title='Education'>
            <div className='space-y-6'>
                {educationData.map((item, index) => (
                    <div key={index} className='grid gap-1 sm:grid-cols-4 sm:gap-6'>
                        <div className='text-sm text-zinc-500'>{item.timeline}</div>
                        <div className='sm:col-span-3'>
                            <div className='font-semibold text-white'>{item.schoolName}</div>
                            <div className='text-sm text-zinc-400'>
                                {item.degree} · GPA {item.gpa}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    )
}

export default Education
