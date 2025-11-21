import React from "react";
import { FormControl, MenuItem, TextField } from "@mui/material";
import { Controller } from "react-hook-form";
const InputSelectFilter = ({
  name,
  control,
  label,
  Option,
  handlStatusChange,
  value,
  defaultValue
}) => {
  return (
    <FormControl fullWidth>
      <Controller
      name={name}
      control={control}
      defaultValue={defaultValue ? defaultValue : ""}
      render={({ field }) => (
        <TextField
          {...field}
          label={label}
          id={name}
          select
          // label={label}
          fullWidth
          onChange={(event) => {
            const selectedValue = event.target.value;
            field.onChange(selectedValue); // Update form value
          handlStatusChange(event.target.value); // Execute callback with selected value
          }}
        >
{Option.map((option) => (
  <MenuItem key={option.id} value={option.value}>
    {option.label}
  </MenuItem>
))}        </TextField>
      )}
    />
    </FormControl>
  );
};
export default InputSelectFilter;