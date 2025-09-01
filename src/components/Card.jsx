const Card = ({ title, children, className = "" }) => {
    return (
      <div className={`bg-white shadow rounded-lg p-4 ${className}`}>
        {title && <h3 className="text-lg font-semibold mb-3">{title}</h3>}
        {children}
      </div>
    );
  };
  
  export default Card;
  