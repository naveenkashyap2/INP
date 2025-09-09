
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Courses from './components/Courses'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {


  return (

    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex-row'>
        <Hero />
        <Courses />
        <Features />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>



  );
};

export default App;
