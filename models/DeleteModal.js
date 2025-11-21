import React from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
export default function DeleteModal({
  onDelete,
  deleteOpenModal,
  deleteHandleModalClose,
}) {
  return (
    <>   
      {" "}
      <Dialog open={deleteOpenModal} onClose={deleteHandleModalClose}>
        <DialogTitle>{"Delete Confirmation"}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={deleteHandleModalClose} color="primary">
            Cancel
          </Button>
          <Button onClick={onDelete} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
