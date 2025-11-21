import { InputLabel, MenuItem, Select } from "@mui/material";
import React from "react";
import { Controller } from "react-hook-form";
function ExpendedInput({
  name,
  errors,
  control,
  label,
  defaultValue,
  setProjectTypeValue,
}) {
  const handleTaskChange = (event) => {
    setProjectTypeValue(event.target.value);
  };

  const options = [
    { label: "Hourly", value: "Hourly" },
    { label: "Fixed", value: "Fixed" },
  ];

  return (
    <>
      <InputLabel>{label}</InputLabel>
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue || ""} // Updated defaultValue handling
        render={({ field }) => (
          <Select
            label={label}
            id={name}
            {...field}
            error={!!errors?.[name]}
            className="shadow-lg"
            onChange={(e) => {
              field.onChange(e);
              handleTaskChange(e); // Your custom onChange logic
            }}
          >
            {options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        )}
      />

      {errors?.[name] && (
        <p className="text-red-600 text-xs">{errors[name]?.message}</p>
      )}
    </>
  );
}
export default ExpendedInput;
