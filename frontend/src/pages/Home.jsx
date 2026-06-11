import Hero from './Hero'
import Services from './Services'
import About from './About'
import Portfolio from './Portfolio'
import Book from './Book'

function Home({ handleScrollTo }) {
  return (
    <>
      <Hero handleScrollTo={handleScrollTo} />
      <Services handleScrollTo={handleScrollTo} />
      <About handleScrollTo={handleScrollTo} />
      <Portfolio />
      <Book />
    </>
  )
}

export default Home
