import React from 'react';

interface SafeImageProps {
  id: string;
  className?: string;
  alt?: string;
  onClick?: () => void;
}

export default function SafeImage({ id, className = '', alt = '', onClick }: SafeImageProps) {
  // Try direct image extensions common to Chevereto
  const formats = ['png', 'jpg', 'jpeg', 'webp'];
  const [formatIndex, setFormatIndex] = React.useState(0);
  const [error, setError] = React.useState(false);

  const src = `https://iili.io/${id}.${formats[formatIndex]}`;

  const handleError = () => {
    if (formatIndex < formats.length - 1) {
      setFormatIndex((prev) => prev + 1);
    } else {
      setError(true);
    }
  };

  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-zinc-950 border border-white/5 text-center p-4 ${className}`}>
        <span className="text-white/20 text-xs font-mono">IMAGE LOADING ERROR</span>
        <span className="text-white/10 text-[9px] font-mono mt-1">ID: {id}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      className={className}
      alt={alt}
      onClick={onClick}
      onError={handleError}
      referrerPolicy="no-referrer"
    />
  );
}
