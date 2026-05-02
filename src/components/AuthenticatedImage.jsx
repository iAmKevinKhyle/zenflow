import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";
import api from "../api/axios";
import Skeleton from "./Skeleton";

const AuthenticatedImage = ({ path, className = "", alt = "image" }) => {
  const [imgSrc, setImgSrc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let objectUrl = null;

    const fetchImage = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await api.get(path, {
          responseType: "blob",
        });

        objectUrl = URL.createObjectURL(response.data);
        setImgSrc(objectUrl);
      } catch (err) {
        console.error("Error loading image", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    if (path) {
      fetchImage();
    } else {
      setLoading(false);
      setError(true);
    }

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [path]);

  // 🔄 Loading skeleton
  if (loading) {
    return (
      <Skeleton
        className={`${className} bg-gray-100 animate-pulse rounded-xl`}
      />
    );
  }

  // ❌ Error / No image
  if (error || !imgSrc) {
    return (
      <div
        className={`${className} flex flex-col items-center justify-center text-gray-400`}
      >
        <ImageOff size={20} />
        <span className="text-xs mt-1">No image found</span>
      </div>
    );
  }

  // ✅ Image
  return (
    <img
      src={imgSrc}
      className={`${className} object-cover rounded-xl`}
      alt={alt}
    />
  );
};

export default AuthenticatedImage;
