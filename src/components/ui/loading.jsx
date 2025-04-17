export function Loading({ size = "default", className = "" }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    default: "w-16 h-16",
    lg: "w-24 h-24"
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      <div className={`${sizeClasses[size]} ${className}`}>
        <div className="relative w-full h-full">
          {/* Outer glow effect */}
          <div className="absolute -inset-4 bg-[#0A38C6]/10 rounded-full blur-xl"></div>
          {/* Outer spinner */}
          <div className="absolute w-full h-full border-8 border-[#0A38C6]/10 rounded-full shadow-lg"></div>
          {/* Middle spinner */}
          <div className="absolute w-full h-full border-8 border-[#0A38C6]/20 rounded-full animate-spin-slow"></div>
          {/* Inner spinning element */}
          <div className="absolute w-full h-full border-8 border-transparent border-t-[#0A38C6] rounded-full animate-spin">
            {/* Dot at the end of spinner */}
            <div className="absolute top-0 right-0 w-4 h-4 bg-[#0A38C6] rounded-full transform -translate-y-1/2 shadow-md"></div>
          </div>
        </div>
      </div>
    </div>
  );
} 