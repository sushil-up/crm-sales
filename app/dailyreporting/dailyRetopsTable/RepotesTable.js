import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, Tooltip } from "@mui/material";
import NoteAltRoundedIcon from "@mui/icons-material/NoteAltRounded";
import DataNotFound from "@/components/DataNotFound";
import Loading from "@/app/users/loading";

function RepotesTable({ BidData , loading , openCoverLetter }) {

  return (
    <>
      {BidData?.length ? (
        BidData?.map((item, index) => {
          return (
            <Accordion
              key={Math.random()}
              defaultExpanded={true}
              className="bg-white accordin-main"
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                className="p-0"
              >
                <Typography className="capitalize ">
                  <b>{item.date}</b>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                {loading && <Loading />}
                <TableContainer component={Paper} className="report-table">
                  <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead className="hour-tablehead">
                      <TableRow className="bg-gray-300">
                        <TableCell className="bg-theme-color !text-white">
                          User Name
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Client Name
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Portal
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Status
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Date
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Job Url
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Project Type
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Rate
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Connects Used
                        </TableCell>
                        <TableCell className="bg-theme-color !text-white">
                          Cover Letter{" "}
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    {item?.users?.map((user, index2) => {
                      return (
                        <>
                          <TableBody key={user.full_name}>
                            <TableRow className="light-grey">
                              <TableCell className="capitalize !text-slate-950">
                                <b>{user.full_name}</b>
                              </TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                              <TableCell></TableCell>
                            </TableRow>
                            {user?.bids?.map((bid, index3) => {
                              return (
                                <>
                                  <TableRow
                                    key={Math.random()}
                                    sx={{
                                      "&:last-child td, &:last-child th": {
                                        border: 0,
                                      },
                                    }}
                                  >
                                    <TableCell>{bid.profile}</TableCell>
                                    <TableCell>{bid.client_name}</TableCell>
                                    <TableCell>{bid.portal}</TableCell>
                                    <TableCell>{bid.status}</TableCell>
                                    <TableCell> {bid.date}</TableCell>
                                    <TableCell> {bid.job_url}</TableCell>
                                    <TableCell> {bid.project_type}</TableCell>
                                    <TableCell>
                                      {bid.project_type == "Fixed"
                                        ? bid.budget
                                        : bid.hourly_rate}
                                    </TableCell>
                                    <TableCell> {bid.connects_used}</TableCell>
                                    <TableCell className="p-2.5">
                                      <Tooltip
                                        title="Cover Letter"
                                        placement="top-start"
                                      >
                                        <Button
                                          className="text-red-500 bg-orange-30 hover:bg-orange-300"
                                          onClick={() =>
                                            openCoverLetter(bid.cover_letter)
                                          }
                                        >
                                          <NoteAltRoundedIcon />
                                        </Button>
                                      </Tooltip>
                                    </TableCell>
                                  </TableRow>
                                </>
                              );
                            })}
                          </TableBody>
                        </>
                      );
                    })}
                  </Table>
                </TableContainer>
              </AccordionDetails>
            </Accordion>
          );
        })
      ) : (
        <DataNotFound />
      )}
    </>
  );
}

export default RepotesTable;
