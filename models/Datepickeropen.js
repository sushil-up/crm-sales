import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { DateRangePicker } from "react-date-range";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { Button } from "@mui/material";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";



function Datepickeropen({
  handleDateFilterClose,
  openDateFilterUser,
  setSelectionRange,
  setOpenDateFilterUser,
  handleSetDate,
  selectionRange
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <>
      <Dialog
        fullScreen={fullScreen}
        open={openDateFilterUser}
        onClose={handleDateFilterClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {"Data Filter By User"}
        </DialogTitle>
        <DialogContent>
          {openDateFilterUser ? (
            <div className="date">
              <DateRangePicker
                ranges={[selectionRange]}
                onChange={(ranges) => {
                  setSelectionRange({
                    ...ranges.selection,
                    key: "selection",
                  });
                }}
              />
            </div>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDateFilterUser(false)} autoFocus>
            close
          </Button>
          <Button onClick={handleSetDate} autoFocus>
            ok
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default Datepickeropen;
