// src/components/Testimonials.jsx
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Naveen",
      role: "Frontend Developer at Google",
      image: "https://images.unsplash.com/photo-1584940120743-8981ca35b012?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNvcnBvcmF0ZSUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
      content: "Coding Ninja completely transformed my career. The project-based approach helped me build a strong portfolio, and the mentorship was invaluable. I went from zero coding experience to landing a job at Google in just 6 months!"
    },
    {
      name: "Anil pal",
      role: "Software Engineer at Amazon",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      content: "The curriculum is up-to-date with the latest industry trends. I learned React, Node.js, and cloud deployment, which directly helped me in my current role. The career support team also helped me ace my technical interviews."
    },
    {
      name: "Harsh",
      role: "UX Designer at Microsoft",
      content: "As a designer transitioning into tech, I was intimidated at first. But the supportive community and step-by-step guidance made the learning process enjoyable. Now I can code my own prototypes and collaborate better with developers."
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Success Stories</h2>
          <p className="section-subtitle">
            Hear from our students who transformed their careers with Coding Ninja
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 relative"
            >
              <div className="absolute -top-5 left-8 text-6xl text-primary/20">"</div>
              <p className="text-gray-700 mb-6 pt-4 leading-relaxed">{testimonial.content}</p>
              <div className="flex items-center">
                {testimonial.image ? (
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                    <span className="text-primary font-bold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-dark">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-primary/10 rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-dark mb-4">Ready to start your journey?</h3>
            <p className="text-lg text-dark-lighter mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their careers with our coding programs.
            </p>
            <button className="btn btn-primary text-lg px-10 py-4">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;