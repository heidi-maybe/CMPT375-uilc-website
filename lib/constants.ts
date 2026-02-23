/**
 * Shared Constants
 *
 * OWNER: Lauren (Project Lead)
 * Use these constants throughout the project for consistency.
 */

export const SITE_NAME = "Utah Independent Living Center";
export const SITE_DESCRIPTION =
  "Empowering people with disabilities to live independently and participate fully in their communities.";

export const CONTACT = {
  phone: "(801) 466-5900",
  email: "info@uilc.org",
  address: "3445 South Main Street",
  city: "Salt Lake City",
  state: "UT",
  zip: "84115",
} as const;

export const COUNTIES_SERVED = [
  "Salt Lake",
  "Tooele",
  "Summit",
] as const;
