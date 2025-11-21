"use client";
// Import necessary libraries
import React, { useState } from "react";
import { Button, Grid } from "@mui/material";
import FormDatePickerRange from "@/components/share/forminputs/FormDatePickerRange";
import FormInputSelect from "@/components/share/forminputs/FormInputSelect";

function DeshbordFilter({ setValue, control  ,startDateformat ,endDateformat}) {
  // taking user options from .env file :-
  const userNamesString = process.env.NEXT_PUBLIC_USER_NAME;
  const userEnv = JSON.parse(userNamesString);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item md={4} xs={6} className="pt-4 px-2 ">
          <FormDatePickerRange
            rhfSetValue={setValue}
            startDateName="startDate"
            endDateName="endDate"
            defaultStartDate={startDateformat}
            defaultEndDate={endDateformat}
          />
        </Grid>
        <Grid item md={4} className="pt-4 px-2 ">
          <FormInputSelect
            name="userId"
            label="User Name"
            options={userEnv}
            defaultValue=""
            control={control}
          />
        </Grid>
        <Grid item md={4} xs={6} className="pt-4 px-2 ">
          <Button
            className="w-full h-full bg-red-800 text-white hover:text-blue-600"
            variant="outlined"
            position="fixed"
            type="submit"
          >
            Search
          </Button>
        </Grid>
      </Grid>
    </>
  );
}
export default DeshbordFilter;
