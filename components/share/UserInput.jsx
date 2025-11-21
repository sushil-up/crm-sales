import React from "react";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { Controller } from "react-hook-form";

const UserInput = ({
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
      <InputLabel id="demo-simple-select-label">{label}</InputLabel>

      <Controller
        name={name}
        className="autocomplete1222"
        control={control}
        defaultValue={defaultValue}
        render={({ field }) => (
          <Select
            {...field}
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={value}
            label={label}
            defaultValue="All"
            onChange={(event) => {
              const valuee = event.target.value;
              handlStatusChange(valuee);
            }}
          >
            {Option.map((option) => (
             <MenuItem key={option.id} value={option.id}>
             {option.full_name}
           </MenuItem>
            ))}
          </Select>
        )}
      />
    </FormControl>
  );
};

export default UserInput;
