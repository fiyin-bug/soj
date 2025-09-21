import { useState } from 'react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  price: string;
  icon: string;
}

const services: ServiceItem[] = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    description: 'Complete home cleaning including kitchens, bathrooms, bedrooms, and living areas.',
    features: ['Deep cleaning', 'Regular maintenance', 'Move-in/out cleaning'],
    price: 'Starting at €80',
    icon: 'ri-home-heart-line'
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    description: 'Professional office and business cleaning to maintain a productive work environment.',
    features: ['Daily/weekly service', 'Sanitization', 'Restroom maintenance'],
    price: 'Starting at €120',
    icon: 'ri-building-2-line'
  },
  {
    id: 'deep',
    title: 'Deep Cleaning',
    description: 'Intensive cleaning service that tackles every corner and hidden area of your space.',
    features: ['Detailed scrubbing', 'Inside appliances', 'Window cleaning'],
    price: 'Starting at €150',
    icon: 'ri-sparkling-line'
  },
  {
    id: 'construction',
    title: 'Post-Construction',
    description: 'Specialized cleaning after renovations, construction, or remodeling projects.',
    features: ['Dust removal', 'Debris cleanup', 'Final polish'],
    price: 'Starting at €200',
    icon: 'ri-tools-line'
  },
  {
    id: 'move',
    title: 'Move-in/Move-out',
    description: 'Complete cleaning service for moving transitions, ensuring spotless handover.',
    features: ['Full sanitization', 'Cabinet cleaning', 'Appliance cleaning'],
    price: 'Starting at €180',
    icon: 'ri-truck-line'
  },
  {
    id: 'maintenance',
    title: 'Regular Maintenance',
    description: 'Ongoing cleaning service to keep your space consistently clean and fresh.',
    features: ['Weekly/bi-weekly', 'Customizable plans', 'Consistent quality'],
    price: 'Starting at €60',
    icon: 'ri-calendar-check-line'
  }
];

export const ServicesAccordion = () => {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="md:hidden space-y-4">
      {services.map((service) => (
        <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden">
          <button
            onClick={() => toggleItem(service.id)}
            className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mr-3">
                <i className={`${service.icon} text-blue-600 text-lg`}></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
                <p className="text-blue-600 font-bold text-sm">{service.price}</p>
              </div>
            </div>
            <i className={`ri-arrow-${openItems.includes(service.id) ? 'up' : 'down'}-s-line text-gray-600 text-xl transition-transform duration-200`}></i>
          </button>

          {openItems.includes(service.id) && (
            <div className="px-4 pb-4 border-t border-gray-100">
              <p className="text-gray-600 mb-3 mt-3">{service.description}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">What's Included:</h4>
                <ul className="space-y-1">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <i className="ri-check-line text-green-500 mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Book This Service
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
