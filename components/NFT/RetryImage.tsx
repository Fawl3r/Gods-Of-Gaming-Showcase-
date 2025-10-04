import React, { useState, useCallback } from 'react';

interface RetryImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  maxRetries?: number;
  retryDelay?: number;
}

const RetryImage: React.FC<RetryImageProps> = ({ 
  src, 
  alt, 
  maxRetries = 3, 
  retryDelay = 1000,
  ...props 
}) => {
  const [retryCount, setRetryCount] = useState(0);
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = useCallback(() => {
    if (retryCount < maxRetries) {
      setTimeout(() => {
        setImgSrc(`${src}?retry=${retryCount + 1}&t=${Date.now()}`);
        setRetryCount(prev => prev + 1);
      }, retryDelay);
    } else {
      setHasError(true);
    }
  }, [src, retryCount, maxRetries, retryDelay]);

  if (hasError) {
    return (
      <div 
        {...props} 
        style={{
          ...props.style,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#333',
          color: '#666',
          fontSize: '0.8rem',
        }}
      >
        Failed to load image
      </div>
    );
  }

  return (
    <img 
      src={imgSrc} 
      alt={alt} 
      onError={handleError}
      loading="lazy"
      {...props} 
    />
  );
};

export default RetryImage;
