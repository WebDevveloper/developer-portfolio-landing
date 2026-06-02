export type ContactFormData = {
  name: string;
  phone: string;
  email: string;
  comment: string;
};

export type ContactStatus =
  | { type: "idle"; message: "" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };
