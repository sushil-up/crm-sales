import * as Yup from "yup";
function UpdateFormValidation(){
  const editBidsValidationSchema = Yup.object().shape({
    portal: Yup.string().required("Portal is required"),
    profile: Yup.string().required("Profile is required"),
    job_url: Yup.string().required("Job URL is required"),
    job_title: Yup.string().required("Job Title is required"),
    project_type: Yup.string().required("Project Type is required"),
    connects_used: Yup.string().required("Connects Used is required"),
    status: Yup.string().required("Status is required"),
    cover_letter: Yup.string().required("Cover Letter is required"),

  });
           
  return editBidsValidationSchema;
}

export default UpdateFormValidation();