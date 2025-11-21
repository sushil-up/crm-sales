import * as React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import Textarea from "@mui/joy/Textarea";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 1350,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export default function CoverLetter({ CoverLetter, handleClose, open }) {
  return (
    <div>
      <Modal
        keepMounted
        open={open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description"
      >
        <Box sx={style} className="overflow-hidden">
          <Box sx={{ px: 155 }}>
            <Button className="!bg-white">
              <CancelRoundedIcon
                onClick={handleClose}
                className="text-red-500 bg-orange-30 "
              />
            </Button>
          </Box>
          <Box sx={{ p: 1 }}>
            {/* test area for cover Letter */}
            <Textarea
              style={{ color: "black" }}
              defaultValue={CoverLetter}
              minRows={20}
              maxRows={25}
              readOnly={true}
            />
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
