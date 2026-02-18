// types/bookingForm.types.ts
export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  program?: string;
  guests: string;
  healthIssue: string;
  extraInfo: string;
  villa?: string; // For Form2
}

export interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  checkIn?: string;
  checkOut?: string;
  program?: string;
  guests?: string;
  healthIssue?: string;
  extraInfo?: string;
  villa?: string;
}

export interface UseBookingFormProps {
  createdFrom: string;
  includeProgram?: boolean;
  includeVilla?: boolean; // For Form2
  onSubmitSuccess?: () => void;
}