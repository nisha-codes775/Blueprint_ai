function SectionCard({ title, children }) {

  return (

    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-gray-200">

      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {title}
      </h2>

      {children}

    </div>

  );

}

export default SectionCard;