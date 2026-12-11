import { projectData } from '@/data/about'
import Section from './Section'

function Project() {
    return (
        <Section title='Projects'>
            <div className='space-y-8'>
                {projectData.map((project, index) => (
                    <div key={index}>
                        <a
                            href={project.link}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='font-semibold text-white underline-offset-4 hover:underline'
                        >
                            {project.name}
                        </a>
                        <p className='mt-2 text-sm leading-relaxed text-zinc-400'>
                            {project.achievement}
                        </p>
                        <p className='mt-2 text-xs text-zinc-500'>
                            {project.skill.join(' · ')}
                        </p>
                    </div>
                ))}
            </div>
        </Section>
    )
}

export default Project
