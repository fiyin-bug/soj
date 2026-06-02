export const MapContainer = () => {
    return (
      <div className="box-border caret-transparent">
        <div className="bg-gray-50 box-border caret-transparent p-8 rounded-xl">
          <h3 className="text-gray-800 text-2xl font-semibold box-border caret-transparent leading-8 mb-6">
            Service Areas Map
          </h3>
          <div className="aspect-video box-border caret-transparent w-full overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830921453!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1647887253158!5m2!1sen!2sus"
              title="Service Area Map"
              className="box-border caret-transparent h-full w-full"
              sandbox="allow-scripts allow-same-origin allow-presentation"
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
          </div>
          <p className="text-gray-600 text-sm box-border caret-transparent leading-5 text-center mt-4">
            We proudly serve the greater metropolitan area and surrounding
            communities
          </p>
        </div>
      </div>
    );
  };
  