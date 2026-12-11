import Navigation from '@/components/Navigation'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { blogData } from '@/data/blog'
import About from '@/pages/About'
import Blogs from '@/pages/Blogs'
import Footer from '@/components/Footer'
import Content from './pages/Blogs/components/Content'

function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <div className='mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6'>
                <Navigation />
                <main className='flex-1'>
                    <Routes>
                        <Route path='/' element={<About />} />
                        <Route path='/blogs' element={<Blogs />} />
                        {blogData.map((blog, index) => (
                            <Route
                                key={index}
                                path={`/blogs/${blog.name}`}
                                element={<Content blogData={blog} />}
                            />
                        ))}
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    )
}

export default App
