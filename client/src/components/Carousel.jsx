import React, { useState, useEffect, useRef } from 'react';




// Reusable Icon component for navigation arrows
const ArrowIcon = ({ direction = 'left', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {direction === 'left' ? (
      <path d="M15 18l-6-6 6-6" />
    ) : (
      <path d="M9 18l6-6-6-6" />
    )}
  </svg>
);


const App = () => {
  // Array of image URLs for the carousel.
  // Replace these with your actual image paths.
  const images = [
    '/ncbae.jpg',
    '/c2.jpg',
    '/h3.jpg',
  ];

  return (
    <div className="py-6 sm:py-0 sm:min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center ">
      <div className="w-full">
       
        <Carousel images={images} autoPlay={true} autoPlayInterval={3000} />
      </div>
    </div>
  );
};
const Carousel = ({ images, autoPlay = false, autoPlayInterval = 3000 }) => {
  // State to keep track of the current image index
  const [currentIndex, setCurrentIndex] = useState(0);
  // Ref to store the interval ID
  const timeoutRef = useRef(null);

  // Function to reset the autoplay timer
  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  // Function to go to the next image
  const goToNext = () => {
    const isLastImage = currentIndex === images.length - 1;
    const newIndex = isLastImage ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  // useEffect to handle the autoplay functionality
  useEffect(() => {
    if (autoPlay) {
      resetTimeout();
      timeoutRef.current = setTimeout(
        () => goToNext(),
        autoPlayInterval
      );

      return () => {
        resetTimeout();
      };
    }
  }, [currentIndex, autoPlay, autoPlayInterval]);


  // Function to go to the previous image
  const goToPrevious = () => {
    const isFirstImage = currentIndex === 0;
    const newIndex = isFirstImage ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  // Function to go to a specific image by its index
  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className="relative w-full rounded-lg overflow-hidden shadow-2xl">
      {/* Main image display */}
      <div className="relative h-96 md:h-[500px] w-full">
         {images.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Carousel image ${index + 1}`}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={goToPrevious}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-3 rounded-full hover:bg-opacity-60 transition-all duration-300 focus:outline-none"
        aria-label="Previous image"
      >
        <ArrowIcon direction="left" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={goToNext}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-3 rounded-full hover:bg-opacity-60 transition-all duration-300 focus:outline-none"
        aria-label="Next image"
      >
        <ArrowIcon direction="right" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, slideIndex) => (
          <button
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === slideIndex ? 'bg-white scale-125' : 'bg-white bg-opacity-50'
            }`}
            aria-label={`Go to slide ${slideIndex + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default App;
