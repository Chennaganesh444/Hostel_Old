import Image from 'next/image';

export default function Services() {
  const services = [
    {
      title: "Comfortable Rooms",
      desc: "Spacious and well-furnished rooms with attached bathrooms",
      icon: "🛏️"
    },
    {
      title: "Healthy Meals",
      desc: "Nutritious and delicious food prepared by professional chefs",
      icon: "🍽️"
    },
    {
      title: "Study Areas",
      desc: "Quiet spaces for studying and academic success",
      icon: "📚"
    },
    {
      title: "Recreation",
      desc: "Common areas for relaxation and socializing",
      icon: "🎾"
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive facilities to ensure a comfortable living experience
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-primary">{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}