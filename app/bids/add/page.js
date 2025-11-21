"use client";
// Import necessary libraries
import { useForm } from "react-hook-form";
import Box from "@mui/material/Box";
import { useSession } from "next-auth/react";
import moment, * as moments from "moment";
import { Grid } from "@mui/material";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import LayoutHeader from "@/app/layoutHeader";
import FormInput from "@/components/share/forminputs/FormInput";
import FormInputSelect from "@/components/share/forminputs/FormInputSelect";
import { useState } from "react";
import { errorMsg, successMsg } from "@/app/toster-msg/msg";
import { useRouter } from "next/navigation";
import FormTextarea from "@/components/share/forminputs/FormTextarea";
import BidService from "@/services/bidservice";
import FormMobileDatePicker from "@/components/share/forminputs/FormMobileDatePicker";
import { yupResolver } from "@hookform/resolvers/yup";
import BidsFormValidation from "../bidsvalidation/BidsFormValidation";
import ExpendedInput from "@/components/share/forminputs/ExpendedInput";
import Loader from "@/app/auth/Loader";
import DependentSelectInput from "@/components/share/forminputs/DependentSelectInput";
import StaticOptions from "@/components/staticoptions/StaticOptions";

function AddBid() {
  // State variables initialization :-
  const [loader, setLoader] = useState(true);
  const [projectTypeValue, setProjectTypeValue] = useState("");
  const [portalValue, setPortalValue] = useState([]);


// to getting login user details from session:-
  const { data: session } = useSession(); 
  const userId = session?.user?.id;
  const userSettings = session?.user?.userSettings;
  const portalData = userSettings?.portals;
  
  const router = useRouter(); // useRouter hook for redirection

  // for byDefault seclect date:-
  const defalutDate = new Date();
  const defaultDateFormatted = moment(defalutDate).format("YYYY-MM-DD");
  // default values of status and start date :-
  const defaultValues = { status: "New", start_date: defaultDateFormatted };
  // Form control initialization using react-hook-form :-
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(BidsFormValidation),
  });
  // ProfileOptions for the static use in form :-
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

  // Profile value Change :-
  const profileValueChange = (value) => {
    const portalObj = portalData?.find((portal) => portal.portal === value);
    if (portalObj) {
       setPortalValue(portalObj.users);
    } else {
      return []; // Or return a message indicating that no portal was found
    }
  };


  // Handle form submission
  const onSubmit = async (data) => {
    console.log("data" , data)
    setLoader(false);
    const originalStartDate = data.start_date;
    // Changing the date formate
    const startDate = moment(originalStartDate).format("YYYY-MM-DD");

    // for redirecting to route
    const routeStatus = data?.status;
    const dataWithUserId = { ...data, user_id: userId, date: startDate };
    try {
      const bidsData = await BidService.addBids(dataWithUserId);
      if (bidsData.status === true) {
        successMsg(bidsData?.message);
        if (routeStatus == "New") {
          router.push("/bids/allbids");
        } else {
          router.push("/lead");
        }
      } else {
        errorMsg(bidsData?.message);
      }
    } catch (error) {
      errorMsg(error?.response?.data?.message);
    }
    setLoader(true);
  };

  // JSX for the component's UI
  return (
    <>
      <LayoutHeader pageTitle="Add Bid" />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex justify-center mt-10  "
      >
        <Box className="login_form  w-full user-from-container">
          <Grid
            container
            spacing={2}
            className="px-5  flex justify-center mb-10 add-bid-form"
          >
            <Box
              className="login-form-wrapper border-stone-300 py-5 px-4
        bg-gray backgrougColorWhite
        width-400 flex justify-center flex-row flex-wrap  w-full bg-neutral-100 rounded-lg"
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
                      name="start_date"
                      control={control}
                      errors={errors}
                      required={true}
                      label="Enter Date"
                      inputFormat="YYYY-MM-DD"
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
                        value={1}
                        min="1"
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
                <Grid item md={12} xs={12} className="pt-5 px-2 pb-4 h-40">
                  <FormControl fullWidth>
                    <FormTextarea
                      className="shadow-lg relative w-full resize  coverletter"
                      name="cover_letter"
                      control={control}
                      label="Cover Letter"
                      errors={errors}
                      multiline
                    />
                  </FormControl>
                </Grid>
              </Grid>
              {loader ? (
                <Grid item md={12} xs={12} className="!pt-20 px-2 ">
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
                  <Loader />
                </div>
              )}
            </Box>
          </Grid>
        </Box>
      </form>
    </>
  );
}
export default AddBid;
