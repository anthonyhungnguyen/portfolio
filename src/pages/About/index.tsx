import AboutMe from '@/pages/About/components/AboutMe'
import Experience from '@/pages/About/components/Experience'
import Education from '@/pages/About/components/Education'
import Project from '@/pages/About/components/Project'
import Skills from '@/pages/About/components/Skills'

function About() {
    return (
        <div className='space-y-14'>
            <AboutMe />
            <Experience />
            <Project />
            <Education />
            <Skills />
        </div>
    )
}

export default About
