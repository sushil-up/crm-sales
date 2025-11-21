"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import MoneyOffIcon from "@mui/icons-material/MoneyOff";
import GroupIcon from "@mui/icons-material/Group";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { Box, Grid, Link, Typography } from "@mui/material";
import LayoutHeader from "@/app/layoutHeader";
import BidService from "@/services/bidservice";
import DeshbordFilter from "./DeshbordFilter";
import moment, * as moments from "moment";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";

function UserTable() {
  const searchParams = useSearchParams();
  // this is from dashboard :-
  const userFilterStartDate = searchParams?.get("startDate");
  const userFilterEndDate = searchParams?.get("endDate");
  const filterUserID = searchParams?.get("userId");

  // to store api data    bidsStatus
  const [bidsStatus, setBidsStatus] = useState();
  const [userStatus, setUserStatus] = useState();
  const [filters, setFilters] = useState({
    startDate: userFilterStartDate ? userFilterStartDate : "",
    endDate: userFilterEndDate ? userFilterEndDate : "",
    userId: filterUserID ? filterUserID : 1,
  });

  const router = useRouter();

  let currentDate = moment();
  const startDateformat = currentDate.format("YYYY-MM-DD");
  const endDateformat = moment().format("YYYY-MM-DD");

  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      startDate: userFilterStartDate ? userFilterStartDate : startDateformat,
      endDate: userFilterEndDate ? userFilterEndDate : endDateformat,
    },
  });

  // to getting all users status :-
  const GettingAllUserStatus = async (filterData) => {
    const bidStatus = await BidService.getBidsDeshbord(filterData);
    setBidsStatus(bidStatus.data);
  };

  useEffect(() => {
    GettingAllUserStatus(filters);
  }, [filters]);

  const GettingUserValue = (value) => {
    setUserStatus(value);
    return;
  };

  // Handle form submission
  const handleSelect = async (data) => {
    const queryParams = {
      startDate: data.startDate,
      endDate: data.endDate,
      userId: data.userId == "" ? 1 : data.userId,
    };

    const queryString = new URLSearchParams(queryParams).toString();
    setFilters(queryParams); // set filters value
    router.push(`/deshbord/userstatus?${queryString}`); // send filter value as queryString object

    // filter funcitons :-
    GettingAllUserStatus(queryParams);
  };

  return (
    <>
      <Box className="flex border-solid border-b border-slate-300 mb-7 items-center">
        <LayoutHeader pageTitle="User Status " />
      </Box>
      <form onSubmit={handleSubmit(handleSelect)} className="my-9 bid-filter">
        <DeshbordFilter
          startDateformat={startDateformat}
          endDateformat={endDateformat}
          control={control}
          setValue={setValue}
        />
      </form>

      <Grid container spacing={2} className=" text-xl bids-collunms">
        <Grid item xs={2} md={2.25}>
          <Link
            href={
              userFilterStartDate
                ? `/lead?userStatus=${userStatus}&startDate=${userFilterStartDate}&endDate=${userFilterEndDate}&filterUserID=${
                    filterUserID == 1 || filterUserID == null
                      ? ""
                      : filterUserID
                  }`
                : `/lead?userStatus=${userStatus}&startDate=${
                    filters.startDate
                  }&endDate=${filters.endDate}&filterUserID=${
                    filterUserID == 1 || filterUserID == null
                      ? ""
                      : filterUserID
                  }`
            }
          >
            <Box
              className="bg-slate-900 hover:bg-sky-600 text-white py-4 px-4"
              onClick={() => GettingUserValue("Interview")}
            >
              <Typography component="div" className="flex justify-between pb-5">
                <Typography>
                  <GroupIcon className="!text-7xl box-icon" />
                </Typography>
                <Typography className="!text-2xl title">
                  Interview
                  <ArrowDropUpIcon />
                </Typography>
              </Typography>

              <Typography>{bidsStatus?.Interview}</Typography>
            </Box>
          </Link>
        </Grid>
        <Grid item xs={3} md={2.25}>
          <Link
            href={
              userFilterStartDate
                ? `/lead?userStatus=${userStatus}&startDate=${userFilterStartDate}&endDate=${userFilterEndDate}&filterUserID=${
                    filterUserID == 1 || null ? "" : filterUserID
                  }`
                : `/lead?userStatus=${userStatus}&startDate=${filters.startDate}&endDate=${filters.endDate}`
            }
          >
            <Box
              className="bg-slate-900 hover:bg-green-700 text-white py-4 px-4"
              onClick={() => GettingUserValue("Hire")}
            >
              <Typography component="div" className="flex justify-between pb-5">
                <Typography>
                  <GroupIcon className="!text-7xl box-icon" />
                </Typography>
                <Typography className="!text-2xl title">
                  Hire
                  <ArrowDropUpIcon />
                </Typography>
              </Typography>

              <Typography>{bidsStatus?.Hired}</Typography>
            </Box>
          </Link>
        </Grid>
        <Grid item xs={3} md={2.25}>
          <Link
            href={
              userFilterStartDate
                ? `/lead?userStatus=${userStatus}&startDate=${userFilterStartDate}&endDate=${userFilterEndDate}&filterUserID=${
                    filterUserID == 1 ? "" : filterUserID
                  }`
                : `/lead?userStatus=${userStatus}&startDate=${filters.startDate}&endDate=${filters.endDate}`
            }
          >
            <Box
              className="bg-slate-900 hover:bg-red-700 text-white  py-4 px-4"
              onClick={() => GettingUserValue("Reject")}
            >
              <Typography component="div" className="flex justify-between pb-5">
                <Typography>
                  <GroupIcon className="!text-7xl box-icon" />
                </Typography>
                <Typography className="!text-2xl title">
                  {" "}
                  Reject
                  <ArrowDropUpIcon />
                </Typography>
              </Typography>

              <Typography>{bidsStatus?.Reject}</Typography>
            </Box>{" "}
          </Link>
        </Grid>
        <Grid item xs={3} md={2.25}>
          <Link
            href={
              userFilterStartDate
                ? `/bids/allbids?userStatus=${userStatus}&startDate=${userFilterStartDate}&endDate=${userFilterEndDate}&filterUserID=${
                    filterUserID == 1 ? "" : filterUserID
                  }`
                : `/bids/allbids?userStatus=${userStatus}&startDate=${filters.startDate}&endDate=${filters.endDate}`
            }
          >
            <Box
              className="bg-slate-900 hover:bg-pink-400 text-white py-4 px-4"
              onClick={() => GettingUserValue("New")}
            >
              <Typography
                component="div"
                className="flex justify-between pb-5 "
              >
                <Typography>
                  <GroupIcon className="!text-7xl box-icon" />
                </Typography>
                <Typography className="!text-2xl title">
                  New
                  <ArrowDropUpIcon />
                </Typography>
              </Typography>

              <Typography>{bidsStatus?.New}</Typography>
            </Box>{" "}
          </Link>
        </Grid>

        <Grid item xs={3} md={3}>
          <Link
            href={
              userFilterStartDate
                ? `/bids/allbids?startDate=${userFilterStartDate}&endDate=${userFilterEndDate}`
                : `/bids/allbids?&startDate=${filters.startDate}&endDate=${filters.endDate}`
            }
          >
            <Box className="bg-slate-900 hover:bg-yellow-200 text-white py-4 px-4">
              <Typography
                component="div"
                className="flex justify-between pb-5 "
              >
                <Typography>
                  <MoneyOffIcon className="!text-7xl box-icon" />
                </Typography>
                <Typography className="!text-2xl title">
                  Connecte use
                  <ArrowDropUpIcon />
                </Typography>
              </Typography>
              <Typography>{bidsStatus?.ConnectUsed}</Typography>
            </Box>{" "}
          </Link>
        </Grid>
      </Grid>
    </>
  );
}
export default UserTable;
