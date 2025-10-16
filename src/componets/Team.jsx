import Image from 'next/image';

export default function Team() {
  const team = [
    { name: "Four Sharing ", role: "Four beds and Attached bathroom", img: "/images/beds.webp" },
    { name: "Three Sharing", role: "Three beds and Attached bathroom", img: "/images/threebed.webp" },
    { name: "Two Sharing", role: "Two beds and Attached bathroom", img: "/images/twobeds.webp" }
  ];

  return (
    <section id="team" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">Our Rooms</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the Rooms who ensure your comfort and safety
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <Image 
                src={member.img} 
                alt={member.name} 
                width={400} 
                height={400}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}