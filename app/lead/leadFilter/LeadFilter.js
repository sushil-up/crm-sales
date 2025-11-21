"use client";
// Import necessary libraries
import React, { useState } from "react";
import { Button, Grid } from "@mui/material";
import FormDatePickerRange from "@/components/share/forminputs/FormDatePickerRange";
import FormInputSelect from "@/components/share/forminputs/FormInputSelect";
import StaticOptions from "@/components/staticoptions/StaticOptions";
import { useSession } from "next-auth/react";

function LeadFilter({
  setValue,
  control,
  userFilterStartDate,
  userFilterEndDate,
  filterUserID,
  userStatus
}) {
  // getting user from env file
  const usersName = process.env.NEXT_PUBLIC_USER_NAME;
  const userEnv = JSON.parse(usersName);

  //  Getting login user details fron session :-
  const { data: session } = useSession();
  const userId = session?.user?.id;

  return (
    <>
      <Grid container spacing={2}>
        <Grid item md={3} xs={6} className="pt-4 px-2 ">
          <FormDatePickerRange
            rhfSetValue={setValue}
            startDateName="startDate"
            endDateName="endDate"
            defaultStartDate={userFilterStartDate}
            defaultEndDate={userFilterEndDate}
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

        <Grid item md={2} className="pt-4 px-2 ">
          <FormInputSelect
            name="status"
            label="Status"
            options={StaticOptions.statusOptions}
            defaultValue={userStatus ? userStatus : "All"}
            control={control}
          />
        </Grid>
        {userId == 1 ? (    // admin check :-
          <Grid item md={2} className="pt-4 px-2 ">
            <FormInputSelect
              name="userId"
              label="User Name"
              options={userEnv}
              defaultValue={ filterUserID ? filterUserID : ""}
              control={control}
            />
          </Grid>
        ) : (
          ""
        )}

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
export default LeadFilter;
