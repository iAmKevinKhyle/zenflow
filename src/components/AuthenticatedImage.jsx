import { useEffect, useState } from "react";
import api from "../api/axios";

const AuthenticatedImage = ({ path, className, alt }) => {
  const [imgSrc, setImgSrc] = useState(null);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        // Fetch the file as a 'blob'
        const response = await api.get(path, { responseType: "blob" });
        // Create a local temporary URL for the blob
        const url = URL.createObjectURL(response.data);
        setImgSrc(url);
      } catch (err) {
        console.error("Error loading image", err);
      }
    };

    if (path) fetchImage();

    // Cleanup the URL to prevent memory leaks
    return () => {
      if (imgSrc) URL.revokeObjectURL(imgSrc);
    };
  }, [path]);

  if (!imgSrc)
    return <div className={`${className} bg-slate-100 animate-pulse`} />;

  return <img src={imgSrc} className={className} alt={alt} />;
};

export default AuthenticatedImage;
