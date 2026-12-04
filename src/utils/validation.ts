import type { ContactFormData, EnquiryFormData, ValidationResult } from '../types/property';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s().-]{6,20}$/;

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Please enter your email address.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export function validateNewsletterEmail(email: string): ValidationResult {
  const emailError = validateEmail(email);
  return {
    valid: emailError === null,
    errors: emailError ? { email: emailError } : {},
  };
}

export function validateEnquiryForm(data: EnquiryFormData): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailError = validateEmail(data.email);
  if (emailError) {
    errors.email = emailError;
  }

  const trimmedPhone = data.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'Please provide a contact telephone number.';
  } else if (!PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'Please enter a valid phone number including country code if applicable.';
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please share a brief note regarding your enquiry (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.enquiryType.trim()) {
    errors.enquiryType = 'Please select an enquiry type.';
  }

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailError = validateEmail(data.email);
  if (emailError) {
    errors.email = emailError;
  }

  const trimmedPhone = data.phone.trim();
  if (trimmedPhone && !PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'Please enter a valid telephone number.';
  }

  if (!data.message.trim() || data.message.trim().length < 12) {
    errors.message = 'Please provide a short outline of how we may assist you (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
