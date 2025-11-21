import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { DateRangePicker } from "react-date-range";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { useState, useEffect } from "react";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import { Button, FormControl, Grid } from "@mui/material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import moment, * as moments from "moment";

function Datepickeropen({ setValue }) {

  const [datePickerToggle, setDatePickerToggle] = useState(false);

  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
  });
  const { endDate, startDate } = selectionRange;

  // To handle set date and close :-
  

  const handleDateFilterClose = () => {
    setDatePickerToggle(false);
  };

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <>
      <Button
        className="w-full h-full"
        position="fixed"
        variant="outlined"
        startIcon={<FilterAltIcon />}
        onClick={() => setDatePickerToggle(!datePickerToggle)}
      >
        <h1>
          {moment(startDate).format("YYYY-MM-DD")}
          <b>/</b>
          {moments(endDate).format("YYYY-MM-DD")}
        </h1>
      </Button>

      <Dialog
        fullScreen={fullScreen}
        open={datePickerToggle}
        onClose={handleDateFilterClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {"Data Filter By User"}
        </DialogTitle>
        <DialogContent>
          {datePickerToggle ? (
            <div className="date">
              <DateRangePicker
                ranges={[selectionRange]}
                onChange={(ranges) => {
                  setSelectionRange(
                    {
                      ...ranges.selection,
                      key: "selection",
                    },
                    setValue("firstName", ranges.selection)
                  );
                }}
              />
            </div>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDateFilterClose} autoFocus>
            close
          </Button>
          <Button onClick={handleDateFilterClose} autoFocus>
            ok
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default Datepickeropen;
