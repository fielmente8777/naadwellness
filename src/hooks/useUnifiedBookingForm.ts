import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useDebounce } from "./useDebounce";
import {
  BookingFormData,
  FormErrors,
  UseBookingFormProps,
} from "@/@types/bookingForm.types";
import { contact } from "@/utils/constent";

const initialFormData: BookingFormData = {
  fullName: "",
  countryCode: "+91",
  phone: "",
  email: "",
  checkIn: "",
  checkOut: "",
  program: "",
  guests: "1",
  healthIssue: "",
  extraInfo: "",
  villa: "",
  time: "",
};

export const useUnifiedBookingForm = ({
  createdFrom,
  includeProgram = false,
  includeVilla = false,
  onSubmitSuccess,
}: UseBookingFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});

  const debouncedEmail = useDebounce(formData.email, 500);
  const debouncedPhone = useDebounce(formData.phone, 500);

  const validateEmail = (email: string): boolean =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone: string): boolean => {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone);
  };

  // Debounced Email Validation
  useEffect(() => {
    if (debouncedEmail && !validateEmail(debouncedEmail)) {
      setErrors((prev) => ({
        ...prev,
        email: "Invalid email format",
      }));
    } else if (debouncedEmail && validateEmail(debouncedEmail)) {
      setErrors((prev) => {
        const { email, ...rest } = prev;
        return rest;
      });
    }
  }, [debouncedEmail]);

  // Debounced Phone Validation
  useEffect(() => {
    if (debouncedPhone && !validatePhone(debouncedPhone)) {
      setErrors((prev) => ({
        ...prev,
        phone: "Phone must be 10-15 digits",
      }));
    } else if (debouncedPhone && validatePhone(debouncedPhone)) {
      setErrors((prev) => {
        const { phone, ...rest } = prev;
        return rest;
      });
    }
  }, [debouncedPhone]);

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Phone must be 10-15 digits";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }

    if (includeProgram && !formData.program) {
      newErrors.program = "Please select a program";
      isValid = false;
    }
    if (includeProgram && !formData.time) {
      newErrors.time = "Please select preferred time";
      isValid = false;
    }

    if (includeVilla && !formData.villa) {
      newErrors.villa = "Please select a package";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [formData, includeProgram, includeVilla]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const setFieldValue = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Build description based on available fields
      const descriptionParts = [];
      if (formData.program)
        descriptionParts.push(`Program: ${formData.program}`);
      if (formData.villa)
        descriptionParts.push(`wellness Package: ${formData.villa}`);
      if (formData.time)
        descriptionParts.push(`Preferred Time: ${formData.time}`);
      if (formData.guests) descriptionParts.push(`Guests: ${formData.guests}`);
      if (formData.healthIssue)
        descriptionParts.push(`Health Issue: ${formData.healthIssue}`);
      if (formData.extraInfo)
        descriptionParts.push(`Extra Info: ${formData.extraInfo}`);

      const { data } = await axios.post(
        "https://nexon.eazotel.com/eazotel/addcontacts",
        {
          Domain: contact.formDomain,
          email: formData.email,
          Name: formData.fullName,
          Contact: formData.countryCode + formData.phone,
          Description: descriptionParts.join("\n"),
          check_in: formData.checkIn,
          check_out: formData.checkOut,
          created_from: createdFrom,
          source_url: window.location.href,
        }
      );

      if (data.Status) {
        setSubmitSuccess(true);
        resetForm();

        if (onSubmitSuccess) {
          onSubmitSuccess();
        }

        setTimeout(() => setSubmitSuccess(false), 3000);
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    submitSuccess,
    handleChange,
    handleSubmit,
    setFieldValue,
    resetForm,
    validateForm,
  };
};
