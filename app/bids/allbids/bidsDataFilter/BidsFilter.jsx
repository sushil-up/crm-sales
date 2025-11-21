"use client";
import React from "react";
import FormInputSelect from "@/components/share/forminputs/FormInputSelect";
import StaticOptions from "@/components/staticoptions/StaticOptions";
import FormInput from "@/components/share/forminputs/FormInput";
import { Button, Grid } from "@mui/material";
import FormDatePickerRange from "@/components/share/forminputs/FormDatePickerRange";

function BidsFilter({ control, watch, setValue, userStartDate, userEndDate }) {
  let optionFilter = watch("optional");

  return (
    <>
      <Grid container spacing={2}>
        <Grid item md={3} xs={6} className="pt-4 px-2 ">
          <FormDatePickerRange
            rhfSetValue={setValue}
            startDateName="startDate"
            endDateName="endDate"
            defaultStartDate={userStartDate}
            defaultEndDate={userEndDate}
          />
        </Grid>

        <Grid item md={2} className="pt-4 px-2 ">
          <FormInputSelect
            name="portal"
            label="portal"
            options={StaticOptions.portalOptions}
            defaultValue="All"
            control={control}
          />
        </Grid>
        <Grid item md={3} xs={6} className="pt-4 px-2 ">
          <FormInputSelect
            name="optional"
            label="Optional"
            options={StaticOptions.OptionalFilter}
            control={control}
          />
        </Grid>
        {(optionFilter === "BidId" || optionFilter === "JobTitle") &&
          optionFilter !== 0 && (
            <Grid item md={2} xs={6} className="pt-4 px-2">
              <FormInput
                className="shadow-lg relative"
                name={optionFilter}
                control={control}
                label={optionFilter}
                multiline
              />
            </Grid>
          )}

        <Grid item md={2} xs={6} className="pt-4 px-2 ">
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
export default BidsFilter;
