"use client";
// Import necessary libraries
import React from "react";
import { Button, Grid } from "@mui/material";
import StaticOptions from "@/components/staticoptions/StaticOptions";
import FormDatePickerRange from "@/components/share/forminputs/FormDatePickerRange";
import FormInputSelect from "@/components/share/forminputs/FormInputSelect";

function CommentsFilter({ control, setValue }) {

  // getting user value from env file;-
  const userNamesString = process.env.NEXT_PUBLIC_USER_NAME;
  const userEnv = JSON.parse(userNamesString);
  return (
    <>
      <Grid container spacing={2}>
        <Grid item md={3} xs={6} className="pt-4 px-2 ">
          <FormDatePickerRange
            rhfSetValue={setValue}
            startDateName="startDate"
            endDateName="endDate"
            // defaultStartDate={userStartDate}
            // defaultEndDate={userEndDate}
          />
        </Grid>

        <Grid item md={3} className="pt-4 px-2 ">
          <FormInputSelect
            name="userId"
            label="USER NAME"
            options={userEnv}
            defaultValue="All"
            control={control}
          />
        </Grid>

        <Grid item md={3} className="pt-4 px-2 ">
          <FormInputSelect
            name="portal"
            label="Portal"
            options={StaticOptions.portalOptions}
            defaultValue="All"
            control={control}
          />
        </Grid>
        <Grid item md={3} xs={6} className="pt-4 px-2 ">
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
export default CommentsFilter;
