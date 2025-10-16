import Image from 'next/image';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="text-4xl font-bold mb-6 text-primary">Contact Us</h2>
            <p className="text-lg mb-8">
              Have questions? We're here to help! Reach out to us using any of the methods below.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-primary text-2xl mr-4">📍</span>
                <div>
                                   <h3 className="font-semibold text-purple-600">Koushik Reddy Womens Hostel</h3>
                  <p>Jaihind Enclave,  </p>
                  <p>Madhapur, Hyderabad,</p>
                  <p>Telangana,India, 500081</p>
                </div>
                  
              </div>
              
             
              <div className="flex items-start">
                <span className="text-primary text-2xl mr-4">📞</span>
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <p>(123) 456-7890</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-primary text-2xl mr-4">✉️</span>
                <div>
                  <h3 className="font-bold">Email</h3>
                  <p>info@womenshaven.com</p>
                </div>
              </div>
               <div className='mt-12 ms-12'>
                  <h3 className="font-semibold text-purple-600">Office Hours</h3>
                  <p>Monday - Sunday: 9AM - 8PM</p>
                </div>
            </div>
          </div>
          
          <div className="md:w-1/2 md:pl-10">
           <div className="p-0 h-112">
             <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.285218756284!2d78.38721997516626!3d17.4460575834512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91895b8adf0b%3A0xa4036160f4a5bf22!2sKoushik%20Reddy%20Womens%20Hostel!5e0!3m2!1sen!2sin!4v1753525220889!5m2!1sen!2sin" 
                width="100%"
                height="100%"
                className="border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>

     
            </div>
            
         
          </div>
         
        </div>
         <div className='mx-auto max-w-3xl mt-6'>
               <form className="bg-white p-8 rounded-lg shadow-lg">
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Name</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea className="w-full px-4 py-2 border rounded-lg" rows="4"></textarea>
              </div>
              <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                Send Message
              </button>
            </form>
          </div>
      </div>
    </section>
  );
}