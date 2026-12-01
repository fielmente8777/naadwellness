import { useState, useEffect, useCallback, useRef } from "react";
import { useDebounce } from "./useDebounce";
import {
  BookingFormData,
  FormErrors,
  UseBookingFormProps,
} from "@/@types/bookingForm.types";
import { contact } from "@/utils/constent";

const LEAD_API_URL = "https://nexon.eazotel.com/eazotel/addcontacts";
const REQUEST_TIMEOUT_MS = 20000;
// Same person (email + phone) re-submitting within this window is treated as a
// duplicate: no new lead is created, they are simply taken to the thank-you page.
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
const LAST_LEAD_KEY = "naad_last_lead";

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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9]{10,15}$/;

const validateEmail = (email: string): boolean => EMAIL_RE.test(email.trim());
const validatePhone = (phone: string): boolean => PHONE_RE.test(phone.trim());

const leadFingerprint = (data: BookingFormData) =>
  `${data.email.trim().toLowerCase()}|${data.countryCode}${data.phone.trim()}`;

const isRecentDuplicate = (fingerprint: string): boolean => {
  try {
    const raw = sessionStorage.getItem(LAST_LEAD_KEY);
    if (!raw) return false;
    const { fp, at } = JSON.parse(raw) as { fp: string; at: number };
    return fp === fingerprint && Date.now() - at < DUPLICATE_WINDOW_MS;
  } catch {
    return false;
  }
};

const rememberLead = (fingerprint: string) => {
  try {
    sessionStorage.setItem(
      LAST_LEAD_KEY,
      JSON.stringify({ fp: fingerprint, at: Date.now() })
    );
  } catch {
    // storage unavailable (private mode etc.) — the in-memory lock still applies
  }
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

  // Synchronous lock: state updates are async, so a fast double-click (or
  // Enter + click) could fire two requests before `isSubmitting` re-renders.
  const submitLockRef = useRef(false);
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    },
    []
  );

  const debouncedEmail = useDebounce(formData.email, 500);
  const debouncedPhone = useDebounce(formData.phone, 500);

  // Debounced Email Validation
  useEffect(() => {
    if (!debouncedEmail) return;
    if (!validateEmail(debouncedEmail)) {
      setErrors((prev) =>
        prev.email ? prev : { ...prev, email: "Invalid email format" }
      );
    } else {
      setErrors((prev) => {
        if (!prev.email) return prev;
        const rest = { ...prev };
        delete rest.email;
        return rest;
      });
    }
  }, [debouncedEmail]);

  // Debounced Phone Validation
  useEffect(() => {
    if (!debouncedPhone) return;
    if (!validatePhone(debouncedPhone)) {
      setErrors((prev) =>
        prev.phone ? prev : { ...prev, phone: "Phone must be 10-15 digits" }
      );
    } else {
      setErrors((prev) => {
        if (!prev.phone) return prev;
        const rest = { ...prev };
        delete rest.phone;
        return rest;
      });
    }
  }, [debouncedPhone]);

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Phone must be 10-15 digits";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (includeProgram && !formData.program) {
      newErrors.program = "Please select a program";
    }
    if (includeProgram && !formData.time) {
      newErrors.time = "Please select preferred time";
    }

    if (includeVilla && !formData.villa) {
      newErrors.villa = "Please select a package";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, includeProgram, includeVilla]);

  const clearFieldError = useCallback((field: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      clearFieldError(name as keyof FormErrors);
    },
    [clearFieldError]
  );

  const setFieldValue = useCallback(
    (field: keyof BookingFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      clearFieldError(field as keyof FormErrors);
    },
    [clearFieldError]
  );

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
  }, []);

  const finishSuccess = () => {
    setSubmitSuccess(true);
    resetForm();
    onSubmitSuccess?.();
    if (successTimerRef.current) clearTimeout(successTimerRef.current);
    successTimerRef.current = setTimeout(() => setSubmitSuccess(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Block any second submission while one is in flight.
    if (submitLockRef.current) return;
    if (!validateForm()) return;

    const fingerprint = leadFingerprint(formData);

    // Already sent this exact lead a moment ago (e.g. back button + resubmit).
    if (isRecentDuplicate(fingerprint)) {
      finishSuccess();
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      // Build description based on available fields
      const descriptionParts: string[] = [];
      if (formData.program)
        descriptionParts.push(`Program: ${formData.program}`);
      if (formData.villa)
        descriptionParts.push(`wellness Package: ${formData.villa}`);
      if (formData.time)
        descriptionParts.push(`Preferred Time: ${formData.time}`);
      if (formData.guests) descriptionParts.push(`Guests: ${formData.guests}`);
      if (formData.healthIssue.trim())
        descriptionParts.push(`Health Issue: ${formData.healthIssue.trim()}`);
      if (formData.extraInfo.trim())
        descriptionParts.push(`Extra Info: ${formData.extraInfo.trim()}`);

      const response = await fetch(LEAD_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          Domain: contact.formDomain,
          email: formData.email.trim(),
          Name: formData.fullName.trim(),
          Contact: formData.countryCode + formData.phone.trim(),
          Description: descriptionParts.join("\n"),
          check_in: formData.checkIn,
          check_out: formData.checkOut,
          created_from: createdFrom,
          source_url: window.location.href,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();

      if (data?.Status) {
        rememberLead(fingerprint);
        finishSuccess();
      } else {
        alert(data?.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      clearTimeout(timeoutId);
      submitLockRef.current = false;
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
