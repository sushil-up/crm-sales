"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Box from "@mui/material/Box";
import { Grid } from "@mui/material";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import usersServie from "@/services/users.service";
import { useRouter } from "next/navigation";
import FormInput from "@/components/share/forminputs/FormInput";
import { errorMsg, successMsg } from "@/app/toster-msg/msg";
import UpdateSchema from "../validationschema/UpdateSchema";
import FormInputSelect from "@/components/share/forminputs/FormInputSelect";
import Loading from "../loading";
import LayoutHeader from "@/app/layoutHeader";
function UserEdit(params) {
  const [data, setData] = useState([]);

  // defalutVlaue for getting single userData
  const defaultValues= {
    full_name:"",
    status: "",
    email :"",
    phone:""
  }
  // state for file uplode
  const [file, setFile] = useState(null);
  const [lodding , setLoading]= useState(false)

  // getting id by params:
  const id = params.params.user;
  const router = useRouter();

  // object for status:-
  const statusOptions=[
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" }
  ]
    
  // useform hook form control form data :
  const {
    control,
    reset,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues ,
    // for validation :-
    resolver: yupResolver(UpdateSchema()),
  });

  // Handle the file upload action
  const fileHandler = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFile(file);
    }
  };

  // onSubmit is for form data:
  const onSubmit = async (data) => {  

 setLoading(true);
    const formattedData = {
      ...data,
      thumbnail: file,
    };

    // to store form data into FormData object for file upload opration:---
    let form = new FormData();
    form.append("profile_image", file);
    form.append("full_name", formattedData.full_name);
    form.append("email", formattedData.email);
    form.append("phone", formattedData.phone);
    form.append("password", formattedData.password);
    form.append("status", formattedData.status);

    try {
   await usersServie.updateuser(id,form);
      // toastify message :
      successMsg("User updated successfully");
      reset();
      router.push("/users");
    } catch (error) {
      errorMsg(error?.response.data.message);
    }
  };

  // userDataGet function is use To get data by id :-
  const userDataGet = async () => {
    try {
      const api = await usersServie.getUserById(id);
      setData(api.data);
      reset(api.data);

    } catch (error) {
      errorMsg(error?.response.data.message);
      router.push("/users");
    }
  };

  // useEffect is use to render userDataGet funtion on browser:-
  useEffect(() => {
    userDataGet();
  }, []);

  return (
    <>
     <LayoutHeader pageTitle="Edit User" />
       <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex justify-center mt-10"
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
        width-400 flex justify-center flex-row flex-wrap  w-full bg-neutral-100 rounded-lg"
            >
              
             
              <Grid item xl={4} lg={6} md={6} xs={12} className="pt-4 px-2 pb-4">
                <FormControl fullWidth>
                  <FormInput
                    inputType="text"
                    name="full_name"
                    control={control}
                    label="FullName"
                    errors={errors}
                    className="shadow-lg relative"
                  />
                </FormControl>
              </Grid>

              
              <Grid item xl={4} lg={6} md={6} xs={12} className="pt-4 px-2 pb-4">
                <FormControl fullWidth>
                  <FormInput
                    inputType="email"
                    name="email"
                    control={control}
                    label="Email"
                    errors={errors}
                    className="shadow-lg relative"
                  />
                </FormControl>
                
              </Grid>

              
              <Grid item xl={4} lg={6} md={6} xs={12} className="pt-4 px-2 pb-4">
                <FormControl fullWidth>
                  <FormInput
                    inputType="password"       
                    name="password"
                    control={control}
                    label="Password"
                    errors={errors}
                    className="shadow-lg relative"
                  />
                </FormControl>
              </Grid>
              
           
              <Grid item xl={4} lg={6} md={6} xs={12} className="pt-4 px-2 pb-4">
                <FormControl fullWidth>
                  <FormInput
                    inputType="number"
                    name="phone"
                    control={control}
                    label="Phone No"
                    className="shadow-lg relative"
                    errors={errors}
                  />
                </FormControl>
              </Grid>
             
              <Grid item xl={4} lg={6} md={6} xs={12} className="pt-4 px-2 pb-4">
                <FormControl fullWidth>
                  <FormInputSelect
                    name="status"
                    control={control}
                    label="Status"
                    className="shadow-lg relative"
                    options={statusOptions}
                    errors={errors}
                  />
                </FormControl>
              </Grid>
             

            
              <Grid item xl={4} lg={6} md={6} xs={12} className="pt-4 px-2 pb-4">
                <FormControl fullWidth>
                  <label className="">Upload multiple files</label>
                  <input
                    type="file"
                    {...register("profile_image")}
                    onChange={(e) => fileHandler(e)}
                  />
                </FormControl>
              </Grid>
              <Grid item md={12} xs={12} className="pt-4 px-2">
                <FormControl fullWidth>
                  <Button
                    type="submit"
                    className="bg-orange-700 hover:bg-orange-900 cursor-pointer w-24"
                    variant="contained"
                  >
                    submit
                  </Button>
                </FormControl>
              </Grid>
              <Grid item md={12} xs={12} className="pt-4 px-2">
                <div className="h-screen flex items-center justify-center">
                  {lodding && <Loading/>}
                </div>
              </Grid>
            </Box>
          </Grid>
        </Box>
      </form>
    </>
  );
}

export default UserEdit;
