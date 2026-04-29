const Card = ({ title, body, image }) => {
    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-800 uppercase mb-2 truncate">{title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{body}</p>
        </div>
      </div>
    );
  };
  
  export default Card;