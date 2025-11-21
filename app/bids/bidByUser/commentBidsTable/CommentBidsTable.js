// neccessary imports
import React, { useState } from "react";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CommentOutlinedIcon from "@mui/icons-material/CommentOutlined";
import NoteAltRoundedIcon from "@mui/icons-material/NoteAltRounded";
import Tooltip from "@mui/material/Tooltip";
import Paper from '@mui/material/Paper';
import TableContainer from '@mui/material/TableContainer';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Typography,
  Button,
  Box,
} from "@mui/material";
import Link from "next/link";
import CoverLetter from "@/models/CoverLetter";
import CommentUser from "@/models/Comment";
import { useSession } from "next-auth/react";

export default function CommentBidsTable({
  controller,
  handlePageChange,
  bidsData,
  handleTaskChangeRowsPerPage,
  totalCountBids,
  setBidId,
  setBidStatus,

}) {
  // these are some States for cover letter and notes :-
  const [coverLetterDataForSend, setCoverLetterDataForSend] = React.useState(
    []
  );
  const [open, setOpen] = React.useState(false);
  const [commentOpen, setCommentOpen] = React.useState(false);
  const [coverLetterData, setCoverLetterData] = React.useState("");
  const [call, setCall] = useState(false);
  const [bidsId, setBidsId] = React.useState();
  const [allBidsData, setllBidsData] = React.useState([]);
  const { data: session } = useSession();
  const userId = session?.user?.id;
  // this function is for cover Letter :-
  const openCoverLetter = (data) => {
    setOpen(true);
    setCoverLetterDataForSend(data);
    setBidsId(data);
  };

  // openCommmetBox function is for Notes model open and data storing;-
  const openCommmetBox = (data) => {
    setCommentOpen(true);
    setBidStatus(true);
    setBidsId(data.id);
    setBidId(data.id); // for check readed or not
    setCoverLetterData(data.cover_letter);
    setllBidsData(data);
  };
  // handleClose function is for Notes model close;-
  const handleClose = () => {
    setCall(true);
    setCommentOpen(false);
  };

  return (
    <>
      <TableContainer  className="bid-table" component={Paper}>
      <Table>
        <TableHead className="hour-tablehead bg-stone-200">
          <TableRow>
            <TableCell className="p-2.5 bg-theme-color !text-white">Bid Id</TableCell>
            <TableCell className="p-2.5 w-20 bg-theme-color !text-white">
              <span className="block">User Name</span>
              <span className="block">Profile</span>
            </TableCell>
            <TableCell className="p-2.5 bg-theme-color !text-white">Job Title</TableCell>
            <TableCell className="p-2.5 w-34 bg-theme-color !text-white">
              <span className="block">P Type</span>
              <span className="block">Rate </span>
            </TableCell>
            <TableCell className="p-2.5 w-64 bg-theme-color !text-white">
              <span className="block"> C Name </span>
              <span className="block">C Used</span>
            </TableCell>
            <TableCell className="p-2.5 w-10 bg-theme-color !text-white">Status</TableCell>
            <TableCell className="p-2.5 w-32 bg-theme-color !text-white">
              <span className="block">Posted Date </span>
              <span className="block"> Created Date</span>
            </TableCell>
            <TableCell className="p-2.5 w-20 bg-theme-color !text-white">Action </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bidsData?.length > 0 ? (
            bidsData?.map((bids, index) => (
              <TableRow
                key={index}
                className={
                  userId == 1
                    ? bids.read_bid == "1"
                      ? "checked"
                      : "unchecked"
                    : null
                }
              >
                <TableCell className="p-2.5 w-32">#BID-{bids.id}</TableCell>
                <TableCell className="p-2.5">
                  <span className="block w-32">{bids.fullName}</span>
                  <span className="block w-32">{bids.profile}</span>
                </TableCell>
                <TableCell className="p-2.5 !text-blue-500">
                  <Link href={bids.job_url} target="_blank">
                    {bids.job_title}
                  </Link>
                </TableCell>

                <TableCell className="p-2.5">
                  {bids.project_type == "Fixed" ? "F" : "H"}-
                  {bids.hourly_rate == null || false
                    ? bids.budget
                    : bids.hourly_rate}{" "}
                  USD
                </TableCell>

                <TableCell className="p-2.5">
                  {bids.client_name === null || bids.client_name === ""
                    ? "NA"
                    : bids.client_name}
                  -{bids.connects_used}
                </TableCell>
                <TableCell className="p-2.5 w-32  flex-auto">
                  {bids.status}
                </TableCell>
                <TableCell className="p-2.5 w-36">
                  <span className="block w-32"> {bids.date}</span>
                  <span className="block w-40">{bids.createdAt}</span>
                </TableCell>
                <TableCell className="p-2.5 w-20">
                  <Box style={{ display: "flex" }}>
                    <Tooltip title="Edit Bid" placement="top">
                      <Button
                        className="text-green-500 bg-orange-60 hover:bg-orange-300 !p-0"
                        sx={{ minWidth: "20px" }}
                      >
                        <Link href={`/bids/edit/${bids.id}`}>
                          {" "}
                          <EditOutlinedIcon />{" "}
                        </Link>
                      </Button>
                    </Tooltip>

                    <Tooltip title="Cover Letter" placement="top">
                      <Button
                        sx={{ minWidth: "20px" }}
                        className="text-orange-500 bg-orange-30 hover:bg-orange-300 !p-0"
                        onClick={() => openCoverLetter(bids.cover_letter)}
                      >
                        <NoteAltRoundedIcon />
                      </Button>
                    </Tooltip>
                    <Tooltip title="Notes" placement="top">
                      <Button
                        sx={{ minWidth: "20px" }}
                        className="text-yellow-600 bg-Yellow-200  hover:bg-orange-300 !p-0"
                        onClick={() => openCommmetBox(bids)}
                      >
                        <CommentOutlinedIcon />
                      </Button>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan="10">
                <Typography className="text-red-500 text-center">
                  Data Not Found
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      </TableContainer>
      { bidsData?.length > 0 ? (  
      <TablePagination
          className="bg-white"
          component="div"
          onPageChange={handlePageChange}
          page={controller.page}
          count={totalCountBids}
          rowsPerPage={controller.rowsPerPage}
          onRowsPerPageChange={handleTaskChangeRowsPerPage}
        />)
      :""
    
    }
      
      
      {/* Cover letter model */}
      <CoverLetter
        open={open}
        handleClose={() => setOpen(false)}
        CoverLetter={coverLetterDataForSend}
      />

      {/* Notes model */}
      <CommentUser
        commentOpen={commentOpen}
        allBidsData={allBidsData}
        call={call}
        coverLetterData={coverLetterData}
        open={commentOpen}
        handleClose={handleClose}
        bidsId={bidsId}
      />
    </>
  );
}
