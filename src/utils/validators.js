export const validateUserRegistration = (data) => {
  const errors = {};

  // 1. Shared Basic Fields
  if (!data.firstName?.trim()) errors.firstName = "First name is required";
  if (!data.lastName?.trim()) errors.lastName = "Last name is required";
  
  // Email: Standard RFC 5322 regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) errors.email = "Invalid email address";

  // Password: Min 8 chars, 1 Uppercase, 1 Number (Typical security standard)
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!passwordRegex.test(data.password)) {
    errors.password = "Password must be at least 8 characters with a number and uppercase letter";
  }

  // Phone: Must be 11 digits starting with 09
  const phoneRegex = /^09\d{9}$/;
  if (!phoneRegex.test(data.phoneNumber)) {
    errors.phoneNumber = "Phone number must be 11 digits starting with 09";
  }

  // 2. Role-Specific Logic
  if (data.role === "therapist") {
    if (!data.bio || data.bio.length < 20) {
      errors.bio = "Bio must be at least 20 characters long";
    }
    if (data.experience === undefined || data.experience < 0) {
      errors.experience = "Experience must be a positive number";
    }
    if (data.specialties && Array.isArray(data.specialties)) {
      data.specialties.forEach((spec, index) => {
        if (!spec.name) errors[`specialty_name_${index}`] = "Specialty name required";
        if (spec.price < 100) errors[`specialty_price_${index}`] = "Minimum price is 100";
      });
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateUserUpdate = (data) => {
  const errors = {};

  // 1. Shared Basic Fields
  if (!data.firstName?.trim()) errors.firstName = "First name is required";
  if (!data.lastName?.trim()) errors.lastName = "Last name is required";
  
  // Email: Standard RFC 5322 regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) errors.email = "Invalid email address";

  // Phone: Must be 11 digits starting with 09
  const phoneRegex = /^09\d{9}$/;
  if (!phoneRegex.test(data.phoneNumber)) {
    errors.phoneNumber = "Phone number must be 11 digits starting with 09";
  }

  // 2. Role-Specific Logic
  if (data.role === "therapist") {
    if (!data.bio || data.bio.length < 20) {
      errors.bio = "Bio must be at least 20 characters long";
    }
    if (data.experience === undefined || data.experience < 0) {
      errors.experience = "Experience must be a positive number";
    }
    if (data.specialties && Array.isArray(data.specialties)) {
      data.specialties.forEach((spec, index) => {
        if (!spec.name) errors[`specialty_name_${index}`] = "Specialty name required";
        if (spec.price < 100) errors[`specialty_price_${index}`] = "Minimum price is 100";
      });
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};