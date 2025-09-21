export const DesktopNav = () => {
    const scrollToSection = (sectionId: string) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    return (
      <nav className="hidden md:flex items-center space-x-8">
        <button
          onClick={() => scrollToSection('home')}
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
        >
          Home
        </button>
        <button
          onClick={() => scrollToSection('services')}
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
        >
          Services
        </button>
        <button
          onClick={() => scrollToSection('gallery')}
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
        >
          Gallery
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
        >
          Contact
        </button>
        <button
          onClick={() => scrollToSection('booking')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors duration-200"
        >
          Book Now
        </button>
      </nav>
    );
  };
