"use client";
// Import necessary dependencies and components
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Card } from "@mui/material";
import Loading from "@/app/users/loading";
import LayoutHeader from "@/app/layoutHeader";
import { Box } from "@mui/material";
import BidsTable from "../bidtable/BidsTable";
import BidService from "@/services/bidservice";
import BidsFilter from "./bidsDataFilter/BidsFilter";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

// To getting all bids :-
function AllBids() {
  // getting update value from bid update form by router with use of search params :-
  const searchParams = useSearchParams();
  // getting value from dashboard by link with use of search params :-
  const userStartDate = searchParams?.get("startDate");
  const userEndDate = searchParams?.get("endDate");
  const filterUserID = searchParams?.get("filterUserID");
  const bidID = searchParams?.get("bidId");
  const portal = searchParams?.get("portal");
  const title = searchParams?.get("title");

  // State variables initialization
  const [bidsData, setbidsData] = useState([]); // Hour logs data
  const [loading, setLoading] = useState(true); // Loading state
  const [totalCountBids, setTotalCountBids] = useState(1); // Total count of hour logs
  const [getBidId, setBidId] = useState(); // getting bid id from table for bid read use
  const [getBidStatus, setBidStatus] = useState(""); // getting bid status selected by filter
  // Pagination control
  const [controller, setController] = useState({
    page: 0,
    rowsPerPage: 25,
  });

  // state variable for filter meneging :-
  const [filters, setFilters] = useState({
    startDate: userStartDate ? userStartDate : "",
    endDate: userEndDate ? userEndDate : "",
    bidId: bidID ? bidID : "",
    userId: filterUserID ? filterUserID : "",
    portal: portal ? portal : "",
    title: title ? title : "",
  });

  // getting login  user id from session :-
  const { data: session } = useSession();
  const userIdBySession = session?.user?.id;
  const router = useRouter();

  // Function to fetch all bids :-
  const fetchAllBids = async (page, rowPerPage, queryParams) => {
    setLoading(true);
    try {
      const result = await BidService.getAllBidsByFilters(
        page,
        rowPerPage,
        queryParams
      );

      setbidsData(result.data.bids);
      setTotalCountBids(result.data.totalBids);
      setLoading(false);
    } catch (error) {
      console.log("error", error);
      // errorMsg(error?.message);
      setbidsData([]);
    }
    setLoading(false);
  };

  // making loader false if bidsData don't have any data :-
  useEffect(() => {
    fetchAllBids(controller.page, controller.rowsPerPage, filters);

    if (bidsData?.length == 0) {
      setLoading(false);
    }
  }, [controller, filters]);

  // Pagination handler for changing pages
  const handlePageChange = (event, newPage) => {
    setController({
      ...controller,
      page: newPage,
    });
  };

  // Rows per page handler for changing number of rows per page
  const handleTaskChangeRowsPerPage = (event) => {
    setController({
      ...controller,
      rowsPerPage: parseInt(event.target.value, 10),
      page: 0,
    });
  };

  // forReadingCheck :-
  const readingCheck = {
    bid_id: getBidId,
    status: `${getBidStatus}`,
  };

  // this is to showing which one bid is seen :-
  const forReadingCheck = async () => {
    await BidService.forBidsRead(readingCheck);
    fetchAllBids(controller.page, controller.rowsPerPage, filters);
  };

  // admin check :-
  useEffect(() => {
    if (userIdBySession == 1) {
      if (getBidId !== undefined) {
        forReadingCheck();
      }
    }
  }, [getBidId]);

  // useFrom for  getting form data :-
  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      startDate: userStartDate ? userStartDate : "",
      endDate: userEndDate ? userEndDate : "",
    },
  });

  // functions for form submission :-
  const onSubmit = async (data) => {
    const queryParams = {
      startDate: data.startDate,
      endDate: data.endDate,
      bidId: data.BidId == undefined ? "" : data.BidId,
      userId: "",
      portal: data.portal == "All" ? "" : data.portal,
      title: data.JobTitle == undefined ? "" : data.JobTitle,
    };

    const queryString = new URLSearchParams(queryParams).toString();
    setFilters(queryParams); // set filters state
    router.push(`/bids/allbids?${queryString}`); // send parameters value in query string

    // function call with filter parameter value :-
    fetchAllBids(controller.page, controller.rowsPerPage, queryParams);
  };

  return (
    <>
      <Box className="flex border-solid border-b border-slate-300 mb-7 items-center">
        <LayoutHeader pageTitle="All Bids" />
      </Box>
      {/* Bids Filter */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <BidsFilter
          setValue={setValue}
          watch={watch}
          control={control}
          userStartDate={userStartDate}
          userEndDate={userEndDate}
        />
      </form>

      <br></br>

      <Card className="bg-white shadow-2xl">
        {loading == true ? <Loading /> : ""}
        {/* Bids table  */}
        <BidsTable
          setBidStatus={setBidStatus}
          setBidId={setBidId}
          bidsData={bidsData}
          handlePageChange={handlePageChange}
          handleTaskChangeRowsPerPage={handleTaskChangeRowsPerPage}
          totalCountBids={totalCountBids}
          controller={controller}
        />
      </Card>
    </>
  );
}

export default dynamic(() => Promise.resolve(AllBids), { ssr: false });
