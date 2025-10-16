import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen">
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <Image 
        src="/images/banner123.jpg" 
        alt="Women's Hostel" 
        layout="fill" 
        objectFit="cover"
        quality={100}
      />
      <div className="container mx-auto px-4 h-full flex items-center relative z-20">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl font-bold mb-4">Safe & Comfortable Accommodation</h1>
          <p className="text-xl mb-8">Your home away from home with modern amenities and 24/7 security</p>
          <button className="bg-primary hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}