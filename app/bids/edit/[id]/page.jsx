"use client";
// Import necessary libraries
import { useForm } from "react-hook-form";
import Box from "@mui/material/Box";
import { Grid } from "@mui/material";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import LayoutHeader from "@/app/layoutHeader";
import FormInput from "@/components/share/forminputs/FormInput";
import FormInputSelect from "@/components/share/forminputs/FormInputSelect";
import { useEffect, useState } from "react";
import FormTextarea from "@/components/share/forminputs/FormTextarea";
import BidService from "@/services/bidservice";
import FormMobileDatePicker from "@/components/share/forminputs/FormMobileDatePicker";
import { yupResolver } from "@hookform/resolvers/yup";
import UpdateFormValidation from "../../bidsvalidation/UpdateFormValidation";
import ExpendedInput from "@/components/share/forminputs/ExpendedInput";
import moment from "moment";
import { useSession } from "next-auth/react";
import { errorMsg, successMsg } from "@/app/toster-msg/msg";
import Loader from "@/app/auth/Loader";
import DependentSelectInput from "@/components/share/forminputs/DependentSelectInput";
import { useRouter } from "next/navigation";
import StaticOptions from "@/components/staticoptions/StaticOptions";

// Component for adding :-
function EditBid(params) {
  const id = params.params.id;
  // State variables initialization
  const [valueCheck, setValueCheck] = useState(false);
  const [projectTypeValue, setProjectTypeValue] = useState("");
  const [valueCheckBox, setValueCheckBox] = useState("");
  const [portalValue, setPortalValue] = useState([]);
  const [loader, setLoader] = useState(true);
  const [checkValueInFeild, setCheckValueInFeild] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [byIdDate, setByIdDate] = useState("");

 // useRouter hook for redirection 
  const router = useRouter(); 

// to getting login user details
  const { data: session } = useSession(); 
  const userId = session?.user?.id;
  const userSettings = session?.user?.userSettings;
  const portalData = userSettings?.portals;

  // default value for all fields :-
  const defaultValues = {
    portal: "",
    profile: "",
    job_url: "",
    cover_letter: "",
    hourly_rate: "",
    project_type: "",
    connects_used: "",
    job_title: "",
    status: "",
    date: "",
    budget: "",
  };

  // Form control initialization using react-hook-form
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(UpdateFormValidation),
  });

  // Options for the static use in form :-
  const profileOptions = portalValue?.map((item) => ({
    value: item,
    label: item,
  }));
  // portalOptions for the static use in form :-
  const portalOptions = portalData?.map((item) => ({
    value: item.portal,
    label: item.portal,
  }));

  // function for portal value change :-
  const portalValueChange = (value) => {
    profileValueChange(value);
  };
  //  Profile value change:-
  const profileValueChange = (value) => {
    const portalObj = portalData?.find((portal) => portal.portal === value);
    if (portalObj) {
      return setPortalValue(portalObj.users);
    } else {
      return []; // Or return a message indicating that no portal was found
    }
  };

  // forReadingCheck :-
  const isCheckedValue = valueCheckBox == "1" ? "true" : `${isChecked}`;
  const readingCheck = {
    bid_id: id,
    status: isCheckedValue,
  };
  const forReadingCheck = async () => {
    try {
      await BidService.forBidsRead(readingCheck);
    } catch (error) {
      errorMsg(error?.message);
    }
  };

  // Handle form submission
  const onSubmit = async (data) => {
    setLoader(false); // loading
    const originalStartDate = data?.date;
    const checkStatus = data?.status
    // Changing the date formate
    const startDate = moment(originalStartDate.$d).format("YYYY-MM-DD");

    const newDate = valueCheck ? startDate : byIdDate; // add a check for date select or not ?
    const dataWithUserId = { ...data, date: newDate };
    // add check for fields budget and hourly which one is choosed :-
    const userData = {
      ...dataWithUserId,
      budget: projectTypeValue === "Fixed" && dataWithUserId.budget,
      hourly_rate: projectTypeValue === "Hourly" && dataWithUserId.hourly_rate,
    };

    try {
      const bidsData = await BidService.updateBids(id, userData);
      if (bidsData.status === true) {
// Page redirect with on the based status:-
        if( checkStatus == "New"){
          router.push(`/bids/allbids?&startDate=${newDate}&endDate=${newDate}`)
        }else{
          router.push(`/lead?&startDate=${newDate}&endDate=${newDate}`)
        }
        successMsg("Bid updated successfully");
      } else {
        errorMsg(bidsData?.message);
      }
    } catch (error) {
      errorMsg(error?.response?.data?.message);
    }

    // check add for admin :-
    if (userId == 1) {
      if (id !== undefined) {
        forReadingCheck();
      }
    }

    setLoader(true);
  };


  //  this function is to getting Bids data by id:-
  const BidsDataById = async () => {
    try {
      const getBidsById = await BidService.getBidsById(id);
      if (getBidsById.status === true) {
        setValueCheckBox(getBidsById.data.read_bid);
        setProjectTypeValue(getBidsById.data.project_type);
        reset({
          ...getBidsById.data,
          portal: getBidsById.data.portal,
        });
        setByIdDate(getBidsById.data.date);
        profileValueChange(getBidsById.data.portal);
      }
    } catch (error) {
      errorMsg(error?.message);
    }
  };

  const handleChange = (event) => {
    setIsChecked(event.target.checked);
    setValueCheckBox(event.target.checked ? "1" : ""); // Update valueCheckBox based on checkbox state
  };

  // useEffect for function call :-
  useEffect(() => {
    BidsDataById();
  }, [portalData]);

  // JSX for the component's UI
  return (
    <>
      <LayoutHeader pageTitle="Edit Bid" />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex justify-center mt-10  "
      >
        <Box className="login_form  w-full user-from-container">
          <Grid
            container
            spacing={2}
            className="px-5  flex justify-center mb-10"
          >
            <Box
              className="login-form-wrapper border-stone-300 py-5 px-4
        bg-gray backgrougColorWhite
        width-400 flex justify-center flex-row flex-wrap w-full bg-neutral-100 rounded-lg"
            >
              <Grid container>
                <Grid item md={6} xs={12} className="pt-1 px-2 pb-5">
                  <DependentSelectInput
                    name="portal"
                    control={control}
                    label="Portal"
                    optionsValue={portalOptions}
                    ValueChangeOnValue={portalValueChange}
                    errors={errors}
                  />
                </Grid>
                <Grid item md={6} xs={12} className="pt-1 px-2 pb-5">
                  <DependentSelectInput
                    name="profile"
                    control={control}
                    label="Profile"
                    optionsValue={profileOptions}
                    ValueChangeOnValue={portalValueChange}
                    errors={errors}
                  />
                </Grid>
                <Grid item md={6} xs={12} className="pt-5 px-2 pb-4">
                  <FormControl fullWidth>
                    <FormInput
                      className="shadow-lg relative"
                      name="job_url"
                      control={control}
                      label="Job URL"
                      errors={errors}
                      multiline
                    />
                  </FormControl>
                </Grid>
                <Grid
                  item
                  xl={6}
                  lg={6}
                  md={6}
                  xs={12}
                  className="pt-5 px-2 pb-4"
                >
                  <FormControl fullWidth>
                    <FormMobileDatePicker
                      className="shadow-lg relative"
                      name="date"
                      control={control}
                      errors={errors}
                      required={true}
                      label="Enter Date"
                      inputFormat="YYYY-MM-DD"
                      setValueCheck={setValueCheck}
                    />
                  </FormControl>
                </Grid>
                <Grid item md={6} xs={12} className="pt-5 px-2 pb-4">
                  <FormControl fullWidth>
                    <FormInput
                      className="shadow-lg relative"
                      name="job_title"
                      control={control}
                      label="Job Title"
                      errors={errors}
                      multiline
                    />
                  </FormControl>
                </Grid>
                <Grid item md={6} xs={12} className="pt-5 px-2 pb-4">
                  <FormControl fullWidth>
                    <FormInput
                      className="shadow-lg relative"
                      name="client_name"
                      control={control}
                      label="Client Name"
                      errors={errors}
                      multiline
                    />
                  </FormControl>
                </Grid>

                <Grid item md={12} xs={12} className="pt-4 px-2 pb-4">
                  <FormControl fullWidth>
                    <ExpendedInput
                      setCheckValueInFeild={setCheckValueInFeild}
                      projectTypeValue={projectTypeValue}
                      className="shadow-lg relative"
                      name="project_type"
                      control={control}
                      label="Project Type"
                      errors={errors}
                      setProjectTypeValue={setProjectTypeValue}
                      multiline
                    />
                  </FormControl>
                </Grid>

                {/* include otherfield */}
                {projectTypeValue == "Hourly" && (
                  <Grid item md={12} xs={12} className="pt-4 px-2 pb-4">
                    <FormControl fullWidth>
                      <FormInput
                        className="shadow-lg relative"
                        inputType="number"
                        name="hourly_rate"
                        control={control}
                        label="Hourly Rate"
                        errors={errors}
                      />
                    </FormControl>
                  </Grid>
                )}
                {projectTypeValue == "Fixed" && (
                  <Grid item md={12} xs={12} className="pt-4 px-2 pb-4">
                    <FormControl fullWidth>
                      <FormInput
                        className="shadow-lg relative"
                        inputType="number"
                        name="budget"
                        control={control}
                        label="Budget"
                        errors={errors}
                      />
                    </FormControl>
                  </Grid>
                )}
                <Grid item md={6} xs={12} className="pt-4 px-2 pb-4">
                  <FormControl fullWidth>
                    <FormInput
                      className="shadow-lg relative"
                      inputType="number"
                      name="connects_used"
                      control={control}
                      label="Connects Used"
                      errors={errors}
                    />
                  </FormControl>
                </Grid>
                <Grid item md={6} xs={12} className="pt-4 px-2 pb-5">
                  <FormControl fullWidth>
                    <FormInputSelect
                      className="shadow-lg relative"
                      name="status"
                      control={control}
                      label="Status"
                      options={StaticOptions?.statusOptionsForAdd}
                      errors={errors}
                    />
                  </FormControl>
                </Grid>

                <Grid item md={12} xs={12} className="pt-5 px-2 pb-4">
                  <FormControl fullWidth>
                    <FormTextarea
                      className="shadow-lg relative w-full resize coverletter"
                      name="cover_letter"
                      control={control}
                      label="Cover Letter"
                      errors={errors}
                      multiline
                      maxRows="100"
                    />
                  </FormControl>
                </Grid>
              </Grid>
              {userId == 1 ? (
                <Grid item md={12} xs={12} className="pt-5 px-2 pb-4">
                  {" "}
                  {/* check box */}
                  <label htmlFor="ReadComment" className="!mt-2">
                    <input
                      type="checkbox"
                      id="ReadComment"
                      name="vehicle1"
                      value="Bike"
                      onChange={handleChange}
                      checked={valueCheckBox === "1" ? true : false}
                    />
                    &nbsp; Read Comment
                  </label>
                </Grid>
              ) : (
                ""
              )}

              {loader ? (
                <Grid item md={12} xs={12} className="!pt-4 px-2 ">
                  <FormControl fullWidth>
                    <Button
                      type="submit"
                      className="bg-orange-700 hover:bg-orange-900 cursor-pointer w-28"
                      variant="contained"
                    >
                      submit
                    </Button>
                  </FormControl>
                </Grid>
              ) : (
                <div style={{ margin: "auto" }}>
                  {" "}
                  <Loader />{" "}
                </div>
              )}
            </Box>
          </Grid>
        </Box>
      </form>
    </>
  );
}
export default EditBid;
