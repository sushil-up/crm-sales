"use client";
// Import necessary dependencies and components
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Card } from "@mui/material";
import Loading from "@/app/users/loading";
import LayoutHeader from "@/app/layoutHeader";
import { Box } from "@mui/material";
import BidService from "@/services/bidservice";
import { useSession } from "next-auth/react";
import CommentBidsTable from "./commentBidsTable/CommentBidsTable";
import CommentsFilter from "./commentsFilter/CommentsFilter";
import NotesService from "@/services/notesServices";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";

// To getting all hourlogs
function BidsByUser() {
  const searchParams = useSearchParams();
  // this is from dashboard :-
  const userPortal = searchParams?.get("portal");
  const userFilterStartDate = searchParams?.get("startDate");
  const userFilterEndDate = searchParams?.get("endDate");
  const filterUserID = searchParams?.get("userId");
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

  // state variable for maneging filter values :-
  const [filters, setFilters] = useState({
    startDate: userFilterStartDate ? userFilterStartDate : "",
    endDate: userFilterEndDate ? userFilterEndDate : "",
    userId: filterUserID ? filterUserID : "",
    portal: userPortal ? userPortal : "",
  });

  // getting login user details by use of session :-
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const router = useRouter();

  // useForm to getting form data :-
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      startDate: "",
      endDate: "",
    },
  });

  // Function to fetch all hour logs
  const fetchAllBids = async (page, rowsPerPage, filterData) => {
    setLoading(true);
    try {
      const result = await NotesService.getAllbidByUserComments(
        page,
        rowsPerPage,
        filterData
      );

      setbidsData(result.data.bids);
      setTotalCountBids(result.data.totalBids);
      setLoading(false);
    } catch (error) {
      // errorMsg(error?.message)
      setbidsData([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchAllBids(controller.page, controller.rowsPerPage, filters);
    if (bidsData.length == 0) {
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
  const forReadingCheck = async () => {
    await BidService.forBidsRead(readingCheck);
    fetchAllBids(controller.page, controller.rowsPerPage, filters);
  };

  // check for admin :-
  useEffect(() => {
    if (userId == 1) {
      if (getBidId !== undefined) {
        forReadingCheck();
      }
    }
  }, [getBidId]);

  // filter work :-

  // Handle form submission
  const handleSelect = async (data) => {
    const filterData = {
      startDate: data.startDate,
      endDate: data.endDate,
      userId: data.userId == "All" ? "" : data.userId,
      portal: data.portal == "All" ? "" : data.portal,
    };

    const queryString = new URLSearchParams(filterData).toString();
    setFilters(filterData); // set filters state value
    router.push(`/bids/bidByUser?${queryString}`); // send filter value to the in object

    fetchAllBids(controller.page, controller.rowsPerPage, filterData); // function call with parameter
  };

  return (
    <>
      <Box className="flex border-solid border-b border-slate-300 mb-7 items-center">
        <LayoutHeader pageTitle="Comments By User" />
      </Box>
      {/* Bids Filter */}
      <form onSubmit={handleSubmit(handleSelect)} className="my-9 bid-filter">
        <CommentsFilter setValue={setValue} control={control} />
      </form>
      <Card className="bg-white shadow-2xl">
        {loading == true ? <Loading /> : ""}
        {/* Bids table  */}
        <CommentBidsTable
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

export default dynamic(() => Promise.resolve(BidsByUser), { ssr: false });
