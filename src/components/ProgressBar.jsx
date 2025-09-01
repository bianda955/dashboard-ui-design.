const ProgressBar = ({ value = 0 }) => {
    return (
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className="h-4 rounded-full"
          style={{
            width: `${Math.max(0, Math.min(100, value))}%`,
            background: "linear-gradient(90deg,#06b6d4,#2563eb)",
          }}
        />
      </div>
    );
  };
  
  export default ProgressBar;
  