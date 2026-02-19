import type { IndividualInfo } from "./IndividualInfo";
import type { CompanyInfo } from "./CompanyInfo";
import type { ContactType } from "./ContactType";

export type ContactInfo = IndividualInfo | CompanyInfo;

export interface Contact<T extends ContactInfo = ContactInfo> {
  name: string;
  thumbnail: string;
  type: ContactType;
  info: T;
}
