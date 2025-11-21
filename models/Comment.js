import * as React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import AddNotes from "@/app/bids/notes/add/Addnotes";
import { useEffect } from "react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 1000,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export default function CommentUser({
  call,
  handleClose,
  open,
  bidsId,
  coverLetterData,
  allBidsData,
  commentOpen
}) {


  return (
    <div>
      <Modal
        className="overflow-auto"
        keepMounted
        open={open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description"
      >
        <Box sx={style}>
          <Box sx={{ p: 1 }}>
            {/*add notes component */}
            <AddNotes
            commentOpen={commentOpen}
              call={call}
              bidsId={bidsId}
              coverLetterData={coverLetterData}
              open={open}
              allBidsData={allBidsData}
              handleClose={handleClose}
            />
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
