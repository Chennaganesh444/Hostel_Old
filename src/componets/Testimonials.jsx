import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Emily Wilson",
      role: "University Student",
      text: "The hostel provides a safe and supportive environment. The staff is always helpful and the facilities are excellent.",
      img: "/images/testimonials/test1.jpg"
    },
    {
      name: "Jessica Lee",
      role: "Graduate Student",
      text: "I've lived here for two years and couldn't ask for a better place. The community is amazing!",
      img: "/images/testimonials/test2.jpg"
    },
    {
      name: "Amara Okafor",
      role: "Working Professional",
      text: "Perfect location with great amenities. The 24/7 security gives me peace of mind.",
      img: "/images/testimonials/test3.jpg"
    }
  ];

  return (
    <section id="testimonials" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">What Our Residents Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from women who've experienced our hostel firsthand
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
              <div className="mb-6">
                {/* <Image 
                  src={testimonial.img} 
                  alt={testimonial.name} 
                  width={80} 
                  height={80}
                  className="w-20 h-20 rounded-full mx-auto object-cover"
                /> */}
              </div>
              <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
              <h4 className="font-bold">{testimonial.name}</h4>
              <p className="text-primary">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}