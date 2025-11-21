"use client";
import { useState, useEffect } from "react";
import DataFiltter from "./filtterData/DataFiltter";
import LayoutHeader from "@/app/layoutHeader";
import BidService from "@/services/bidservice";
import CoverLetter from "@/models/CoverLetter";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { errorMsg } from "../toster-msg/msg";
import { useForm } from "react-hook-form";
import RepotesTable from "./dailyRetopsTable/RepotesTable";

export default function BasicAccordion() {
  const searchParams = useSearchParams();
  // getting value from dashboard by link with use of search params :-
  const userStartDate = searchParams?.get("startDate");
  const userEndDate = searchParams?.get("endDate");
  const filterUserID = searchParams?.get("userId");
  const status = searchParams?.get("status");

  const [BidData, setBidData] = useState([]);
  // states for the coverLetter:-
  const [open, setOpen] = useState(false);
  const [coverLertterData, setCoverLertterData] = useState([]);
  const [loading, setLoading] = useState(false);
  // state for managing filter data :-
  const [filters, setFilters] = useState({
    startDate: userStartDate ? userStartDate : "",
    endDate: userEndDate ? userEndDate : "",
    userId: filterUserID ? filterUserID : "",
    status: status == "All" ? "" : status,
  });
  // session :-
  const { data: session } = useSession();
  const adminId = session?.user?.id;
  const router = useRouter();

  // useForm to getting form data :-
  const { handleSubmit, setValue, control } = useForm({
    defaultValues: {
      startDate: userStartDate ? userStartDate : "",
      endDate: userEndDate ? userEndDate : "",
    },
  });

  // get all Bids data :-
  const getAllBidsData = async (filterData) => {
    try {
      const allbids = await BidService.togetFilterDataByBids(filterData);
      setBidData(allbids.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorMsg(error?.message);
    }
  };

  useEffect(() => {
    if (adminId !== undefined) {
      if (adminId !== 1) {
        router.push("/bids/allbids");
      }
    }
    getAllBidsData(filters);
  }, [filters]);

  // get data in the coverLertter:-
  const openCoverLetter = (data) => {
    setOpen(true);
    setCoverLertterData(data);
  };

  // Handle form submission

  const handleSelect = async (data) => {
    setLoading(true);

    // filter handleSubmit work :-
    const filterData = {
      startDate: data.startDate,
      endDate: data.endDate,
      userId: data.userId == "All" ? "" : data.userId,
      status: data.status ? data.status : "",
    };
    const queryString = new URLSearchParams(filterData).toString();

    router.push(`/dailyreporting?${queryString}`);
    setFilters(filterData);
    getAllBidsData(filterData);
  };

  return (
    <>
      <LayoutHeader pageTitle="Reports" />
      {/* Data table for filter */}
      <form onSubmit={handleSubmit(handleSelect)} className="my-9 bid-filter">
        <DataFiltter
          setValue={setValue}
          control={control}
          userStartDate={userStartDate}
          userEndDate={userEndDate}
          filterUserID={filterUserID}
        />
      </form>
      <br></br>
      <RepotesTable
        BidData={BidData}
        loading={loading}
        openCoverLetter={openCoverLetter}
      />

{/* cover letter */}
      <CoverLetter
        open={open}
        handleClose={() => setOpen(false)}
        CoverLetter={coverLertterData}
      />
    </>
  );
}
