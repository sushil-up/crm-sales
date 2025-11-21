import * as Yup from "yup";

function UpdateSchema() {
  const addProjectValidationSchema = Yup.object().shape({
    full_name: Yup.string()
      .required("Full Name is requied")

      .min(3, "Minimum 3 characters are requied"),

    password: Yup.string()
      .required("Please Provide a valid password")

      .min(5, "Minimum 5 characters are requied")
      .max(15, "Maximum 15 characters are requied"),
    email: Yup.string()
      .email("Please enter valid email ")
      .required("Email is requied")
      .min(7, "Minimum 7 characters are requied")
      .max(45, "Maximum 45 characters are requied"),

    status: Yup.string().required("Status is requied"),
  });

  return addProjectValidationSchema;
}

export default UpdateSchema;
