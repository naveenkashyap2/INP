// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="py-20 md:py-32 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight">
              Master Coding Like a <span className="text-primary">Ninja</span>
            </h1>
            <p className="text-xl text-dark-lighter mb-8 leading-relaxed">
              Transform your career with our comprehensive coding courses. 
              Learn from industry experts and build real-world projects 
              that will make you stand out in the job market.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="btn btn-primary text-lg py-4 px-8">
                Start Learning Now
              </button>
              <button className="btn btn-outline text-lg py-4 px-8">
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center text-sm text-dark-lighter">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div 
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white bg-gray-300"
                  ></div>
                ))}
              </div>
              <span className="ml-3">
                <strong className="text-dark">10,000+</strong> students already learning
              </span>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="bg-white rounded-2xl shadow-xl p-6 transform md:rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="flex space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-100 overflow-hidden">
                <div className="mb-2 text-gray-400">/* Example: React Component */</div>
                <div className="animate-typing border-r-2 border-primary/50 pr-1 whitespace-nowrap">
                  <div>import React from 'react';</div>
                  <div>function CodingNinja() {'{'}</div>
                  <div className="ml-4">return (</div>
                  <div className="ml-8"><div className="text-3xl font-bold"></div>
                  <div className="ml-12">Become a Coding Ninja!</div>
                  <div className="ml-8"></div></div>
                  <div className="ml-4">);</div>
                  <div>{'}'}</div>
                  <div>export default CodingNinja;</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;