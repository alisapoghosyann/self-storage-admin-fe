export type PhoneNumber = {
  id?: number;
  phoneCountryCode?: string | number | null;
  phoneNumber?: string;
  extension?: number | null;
  SMSCapable?: boolean | null;
};
