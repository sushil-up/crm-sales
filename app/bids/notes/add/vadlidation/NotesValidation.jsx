import * as Yup from "yup";

export const NotesValidation = Yup.object().shape({
  description: Yup.string()
    .min(3, "Minimum 3 characters are required")
    .trim("space is not allowed"),
});
