export const contactRegions = [
  { id: 'US', label: 'United States of America' },
  { id: 'GB', label: 'United Kingdom' },
  { id: 'CA', label: 'Canada' },
  { id: 'DE', label: 'Germany' },
  { id: 'KZ', label: 'Kazakhstan' },
  { id: 'OTHER', label: 'Other country or region' },
];

export const initialEnquiry = {
  name: '',
  email: '',
  phone: '',
  region: '',
  message: '',
  consent: false,
};

export function validateEnquiry({ name, email, phone, region, message, consent }) {
  const errors = {};
  const trimmedPhone = phone.trim();
  const digits = trimmedPhone.replace(/\D/g, '');

  if (!name.trim()) errors.name = 'Enter your first name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!/^\+?[\d ().-]+$/.test(trimmedPhone) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Enter a phone number with 7 to 15 digits, including the country code if needed.';
  }
  if (!contactRegions.some(({ id }) => id === region)) errors.region = 'Choose a country or region.';
  if (!message.trim()) errors.message = 'Tell us a little about your project.';
  if (!consent) errors.consent = 'Confirm that you agree to the demo privacy notice.';

  return errors;
}
