import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import React from "react";
import { Controller } from "react-hook-form";

const DependentSelectInput = ({
  name,
  control,
  ValueChangeOnValue,
  label,
  optionsValue,
  errors,
}) => {
  return (
    <>
      <FormControl className="selectController" fullWidth>
        <InputLabel id="demo-simple-select-label">{label}</InputLabel>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              error={!!errors?.[name]}
              label={label}
              helperText={errors?.[name]?.message}
              onChange={(e) => {
                field.onChange(e);
                ValueChangeOnValue(e.target.value);
              }}
            >
              {optionsValue?.map((option) => (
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
      </FormControl>
    </>
  );
};

export default DependentSelectInput;
