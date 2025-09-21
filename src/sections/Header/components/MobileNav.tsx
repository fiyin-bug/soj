import { useState } from 'react';

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false); // Close menu after navigation
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-transparent p-2 md:hidden"
      >
        <i className={`ri-${isOpen ? 'close' : 'menu'}-line text-2xl text-black transition-transform duration-200`}></i>
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden" onClick={() => setIsOpen(false)}>
          <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 ease-in-out">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-blue-600">Menu</h2>
                <button onClick={() => setIsOpen(false)}>
                  <i className="ri-close-line text-2xl text-gray-600"></i>
                </button>
              </div>

              <nav className="space-y-4">
                <button
                  onClick={() => scrollToSection('home')}
                  className="flex items-center w-full text-left p-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <i className="ri-home-line text-blue-600 mr-3"></i>
                  <span className="text-gray-800 font-medium">Home</span>
                </button>

                <button
                  onClick={() => scrollToSection('services')}
                  className="flex items-center w-full text-left p-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <i className="ri-tools-line text-blue-600 mr-3"></i>
                  <span className="text-gray-800 font-medium">Services</span>
                </button>

                <button
                  onClick={() => scrollToSection('gallery')}
                  className="flex items-center w-full text-left p-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <i className="ri-gallery-line text-blue-600 mr-3"></i>
                  <span className="text-gray-800 font-medium">Gallery</span>
                </button>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="flex items-center w-full text-left p-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <i className="ri-phone-line text-blue-600 mr-3"></i>
                  <span className="text-gray-800 font-medium">Contact</span>
                </button>

                <button
                  onClick={() => scrollToSection('booking')}
                  className="flex items-center w-full text-left p-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors mt-6"
                >
                  <i className="ri-calendar-check-line text-white mr-3"></i>
                  <span className="text-white font-medium">Book Now</span>
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
