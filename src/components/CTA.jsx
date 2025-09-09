// src/components/CTA.jsx
import React from 'react';

const CTA = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Become a Coding Ninja?
          </h2>
          <p className="text-xl text-primary-light mb-10 leading-relaxed">
            Start your journey today and unlock endless possibilities in the tech world. 
            No prior experience required – just your passion to learn.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="btn btn-primary bg-white text-primary hover:bg-gray-100 text-lg py-4 px-8">
              Enroll Now
            </button>
            <button className="btn btn-outline border-white text-white hover:bg-white/10 text-lg py-4 px-8">
              Schedule a Call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;