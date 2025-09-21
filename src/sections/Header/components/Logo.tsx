export const Logo = () => {
    const scrollToHome = () => {
      const element = document.getElementById('home');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    return (
      <button
        onClick={scrollToHome}
        className="text-blue-600 text-2xl font-bold box-border caret-transparent leading-8 font-pacifico hover:text-blue-700 cursor-pointer"
      >
        SparkleClean
      </button>
    );
  };
