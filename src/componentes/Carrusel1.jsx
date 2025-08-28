import React, { useState, useEffect } from 'react';
import '../estilos/Carrusel1.css';
import { FaCircleChevronLeft, FaCircleChevronRight } from 'react-icons/fa6';

const images = [
  'panaderia1.jpg',
  'panaderia2.jpg',
  'panaderia3.jpg',
  'panaderia4.jpg',
  'panaderia5.jpg',
  'panaderia6.jpg',
  'panaderia7.jpg',
  'panaderia8.jpg',
  'panaderia1.jpg',
  'panaderia2.jpg',
  'panaderia3.jpg',
  'panaderia4.jpg',
  'panaderia5.jpg',
  'panaderia6.jpg',
  'panaderia7.jpg',
  'panaderia8.jpg',
  'panaderia1.jpg',
  'panaderia2.jpg',
  'panaderia3.jpg',
  'panaderia4.jpg',
  'panaderia5.jpg',
  'panaderia6.jpg',
  'panaderia7.jpg',
  'panaderia8.jpg',
];

const Carrusel1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className='fondocarrusel'>
      <div className="carrusel">
        <div className="carrusel-inner" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {images.map((image, index) => (
            <div className="carrusel-item" key={index}>
              <img src={image} alt={`Slide ${index}`} />
            </div>
          ))}
        </div>
        <button className="prev" onClick={goToPrevious}>
          <FaCircleChevronLeft />
        </button>
        <button className="next" onClick={goToNext}>
          <FaCircleChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Carrusel1;