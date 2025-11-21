import React, { useEffect, useRef } from "react";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import {
  TimelineOppositeContent,
  timelineOppositeContentClasses,
} from "@mui/lab";
import { Button } from "@mui/material";

function NotesTable({ clickDelete, editNotesFunction, notesData }) {
  // for scrolling automatically taking useRef hook to refrence :-
  const chatContainerRef = useRef(null);
  //for scroll header
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [notesData]);

  return (
    <>
      <div className=" h-56 overflow-auto " ref={chatContainerRef}>
        {notesData?.map((item) => (
          <div className=" flex gap-9" key={item.id}>
            <Timeline
              sx={{
                [`& .${timelineOppositeContentClasses.root}`]: {
                  flex: 0.2,
                },
              }}
            >
              <TimelineItem>
                <TimelineOppositeContent color="textSecondary ">
                  <h1 className="w-40"> {item.date}</h1>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <b>{item["user.full_name"]}</b>
                  &nbsp;&nbsp;
                  {item.description}
                  &nbsp;&nbsp;
                  <Button
                    onClick={() => {
                      editNotesFunction(item.id);
                    }}
                    className="!text-green-700 !hover:bg-green-300"
                    sx={{ minWidth: "20px" }}
                  >
                    Edit
                  </Button>
                  <Button
                    onClick={() => clickDelete(item.id)}
                    className="!text-red-700 m-2 !hover:bg-red-200"
                    sx={{ minWidth: "20px" }}
                  >
                    Delete
                  </Button>{" "}
                </TimelineContent>
              </TimelineItem>
            </Timeline>
          </div>
        ))}
      </div>
    </>
  );
}

export default NotesTable;
