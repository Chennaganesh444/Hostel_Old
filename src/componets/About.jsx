import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <Image 
              src="/images/building.webp" 
              alt="About Us" 
              width={600} 
              height={100}
              className="rounded-lg shadow-lg h-[550px]"
            />
          </div>
          <div className="md:w-1/2 md:pl-10">
            <h2 className="text-4xl font-bold mb-6 text-primary">About Our Hostel</h2>
            <p className="text-lg mb-6">
              Women's Haven provides safe, secure, and comfortable accommodation for women students and working professionals. Our facility features modern amenities in a supportive community environment.
            </p>
            <p className="text-lg mb-6">
               Come experience the warmth and security that makes our hostel a true sanctuary for women seeking a comfortable home during their academic or professional journeys.    
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-2 text-primary">24/7 Security</h3>
                <p>CCTV surveillance and security personnel</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-2 text-primary">Modern Amenities</h3>
                <p>High-speed WiFi, laundry, and common areas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}