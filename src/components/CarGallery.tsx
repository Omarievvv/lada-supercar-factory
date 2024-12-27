import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const CarGallery = () => {
  const carImages = [
    "/lovable-uploads/c96eebe8-10b4-450c-9738-a7e0d7c1d052.png",
    "/lovable-uploads/2ac81f47-023c-4f5c-80b6-1619c8f4872c.png",
    "/lovable-uploads/18816841-9700-4b97-afb7-b43b33866fc5.png",
    "/lovable-uploads/1415157e-58a0-439b-8b21-3e4c7a9410de.png",
    "/lovable-uploads/e7764b7a-5dbd-4a37-a4a9-80541cc98714.png"
  ];

  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Наши Модели</h2>
        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {carImages.map((image, index) => (
              <CarouselItem key={index}>
                <img 
                  src={image} 
                  alt={`LADA Supercar ${index + 1}`} 
                  className="w-full h-[500px] object-cover rounded-lg"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default CarGallery;