"use client";
// Import necessary dependencies and components
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Card } from "@mui/material";
import Loading from "@/app/users/loading";
import LayoutHeader from "@/app/layoutHeader";
import { Box } from "@mui/material";
import BidService from "@/services/bidservice";
import { errorMsg } from "@/app/toster-msg/msg";
import { useSession } from "next-auth/react";
import LeadFilter from "./leadFilter/LeadFilter";
import LeadsTable from "./leadsTable/LeadsTable";
import LeadServices from "@/services/leadServices";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

// To getting all hourlogs
function AllLead() {
  const searchParams = useSearchParams();
  // this is from dashboard :-
  const userStatus = searchParams?.get("userStatus");
  const userFilterStartDate = searchParams?.get("startDate");
  const userFilterEndDate = searchParams?.get("endDate");
  const filterUserID = searchParams?.get("filterUserID");
  // getting from bid update form :-

  // State variables initialization
  const [bidsData, setbidsData] = useState([]); // Hour logs data
  const [loading, setLoading] = useState(true); // Loading state
  const [totalCountBids, setTotalCountBids] = useState(1); // Total count of hour logs
  const [controller, setController] = useState({
    page: 0,
    rowsPerPage: 25,
  }); // Pagination control
  const [getBidId, setBidId] = useState();
  const [getBidStatus, setBidStatus] = useState("");
  
  //get data from session :-
  const { data: session } = useSession();
  const userId = session?.user?.id;

  // state variable for managing firlters :-
  const [filters, setFilters] = useState({
    startDate: userFilterStartDate ? userFilterStartDate : "",
    endDate: userFilterEndDate ? userFilterEndDate : "",
    status: userStatus ? userStatus : "",
    userId: filterUserID ? filterUserID : "",
    portal: "",
  });



  // router for redirection :-
  const router = useRouter();


  // useHookform to getting form data:- 
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      startDate: userFilterStartDate ? userFilterStartDate : "",
      endDate: userFilterEndDate ? userFilterEndDate : "",
    },
  });

  // Function to fetch all data :-
  const fetchAllBids = async (page, rowsPerPage, filters) => {
    setLoading(true);
    try {
      const result = await LeadServices.getAllLeadsFilter(
        page,
        rowsPerPage,
        filters
      );
      setbidsData(result.data.bids);
      setTotalCountBids(result.data.totalBids);
      setLoading(false);
    } catch (error) {
      console.log("error", error);
      errorMsg(error?.message);
    }
    setLoading(false);
  };

  // make loader fale when bidsData not have any value :-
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

  // Rows per page handler for changing number of rows per page :-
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
  const forReadingCheck = async () => {
    await BidService.forBidsRead(readingCheck);
    fetchAllBids(controller.page, controller.rowsPerPage, filters);
  };

  // admin check :-
  useEffect(() => {
    if (userId == 1) {
      if (getBidId !== undefined) {
        forReadingCheck();
      }
    }
  }, [getBidId]);

  // Handle form submission
  const handleSelect = async (data) => {
    const queryParams = {
      startDate: data.startDate,
      endDate: data.endDate,
      status: data.status == "All" ? "" : data.status,
      userId: data.userId == "All"  ? "" : data.userId,
      portal: data.portal == "All" ? "" : data.portal,
    };

    const queryString = new URLSearchParams(queryParams).toString();
    setFilters(queryParams);
    router.push(`/lead?${queryString}`);
    // function call for filter when parameters select :-
    fetchAllBids(controller.page, controller.rowsPerPage, queryParams);
  };

  return (
    <>
      <Box className="flex border-solid border-b border-slate-300 mb-7 items-center">
        <LayoutHeader pageTitle="All Leads" />
      </Box>
      {/* Bids Filter */}
      <form onSubmit={handleSubmit(handleSelect)}>
        <LeadFilter
          setValue={setValue}
          control={control}
          userFilterStartDate={userFilterStartDate}
          userFilterEndDate={userFilterEndDate}
          filterUserID={filterUserID} // for default selection user id
          userStatus={userStatus}     // for default selection userStatus
        />
      </form>
      <br></br>
      <Card className="bg-white shadow-2xl">
        {loading == true ? <Loading /> : ""}
        {/* Bids table  */}
        <LeadsTable
          fetchAllBids={fetchAllBids}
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

export default dynamic(() => Promise.resolve(AllLead), { ssr: false });
