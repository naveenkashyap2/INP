// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">
              <span className="text-white">Coding</span>
              <span className="text-primary">Ninja</span>
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering aspiring developers to master coding and land their dream jobs in tech.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642c.455 0 .867-.093 1.238-.281.372-.188.663-.45.872-.787.21-.337.315-.718.315-1.143 0-.424-.105-.805-.315-1.143-.209-.337-.501-.6-.872-.787-.371-.188-.783-.281-1.238-.281h-3.642v-4zm-8 8h4v12h-4v-12zm-4-4h4v16h-4v-16zm20-8h-4v4h4v-4z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.11 9.381 7.522 11.17.55.102.73-.24.73-.545 0-.271-.014-1.007-.025-1.978-3.058.663-3.713-1.464-3.713-1.464-.504-1.284-1.23-1.627-1.23-1.627-.997-.68.074-.668.074-.668 1.1.076 1.685 1.138 1.685 1.138.98 1.682 2.577 1.198 3.207.914.1-.71.39-1.198.71-1.464-2.49-.285-5.11-1.25-5.11-5.565 0-1.23.434-2.223 1.15-2.986-.11-.285-.5-1.43.11-2.97 0 0 .94-.3 3.08 1.14 1.78-.504 3.69-.504 5.48 0 2.14-1.44 3.07-1.14 3.07-1.14.61 1.54.22 2.685.11 2.97.72.763 1.15 1.755 1.15 2.986 0 4.325-2.62 5.275-5.12 5.55.4.35.76 1.05.76 2.12 0 1.535-.014 2.778-.014 3.15 0 .305.21.665.73.555C19.24 21.36 22 16.9 22 11.987c0-6.62 5.367-11.987 11.988-11.987z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Courses</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Full-Stack Development</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Data Science</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Mobile Development</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">AI and ML</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Cybersecurity</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Press</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 bg-blue">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">FAQs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-dark-lighter flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0 ">
            © {new Date().getFullYear()} CodingNinja. Created by Naveen.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm bg-black ">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm bg-black">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm bg-black">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;