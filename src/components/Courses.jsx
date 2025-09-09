// src/components/Courses.jsx
import React from 'react';

const Courses = () => {
  const courses = [
    {
      title: "Full-Stack Web Development",
      description: "Master both frontend and backend technologies to build complete web applications.",
      skills: ["React", "Node.js", "MongoDB", "Express"],
      duration: "12 weeks",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Data Science & Machine Learning",
      description: "Learn to analyze data and build intelligent systems using Python and ML frameworks.",
      skills: ["Python", "Pandas", "TensorFlow", "Scikit-learn"],
      duration: "14 weeks",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Mobile App Development",
      description: "Create beautiful and functional mobile apps for iOS and Android platforms.",
      skills: ["React Native", "Swift", "Kotlin", "Firebase"],
      duration: "10 weeks",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "UI/UX Design Fundamentals",
      description: "Design intuitive and engaging user experiences for digital products.",
      skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      duration: "8 weeks",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Popular Courses</h2>
          <p className="section-subtitle">
            Choose from our carefully crafted curriculum designed by industry experts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                    course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {course.level}
                  </span>
                  <span className="text-sm text-gray-500">{course.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{course.description}</p>
                
                <div className="mb-5">
                  <h4 className="text-sm font-semibold text-dark mb-2">Skills you'll learn:</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button className="btn btn-primary w-full">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="btn btn-outline">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;