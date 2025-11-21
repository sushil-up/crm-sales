import TextField from "@mui/material/TextField";
import { Controller } from "react-hook-form";

export default function FormTextarea({
  name,
  errors,
  control,
  label,
  inputType,
  className,
  defaultValue,
  multiline,
}) {
  return (
    <div>
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue ? defaultValue : ""}
        render={({ field }) => (
          <TextField
            {...field}
            aria-label="minimum height"
            className={className}
            fullWidth
            label={label}
            rows={3}
            type={inputType}
            error={!!errors?.[name]}
            helperText={errors?.[name]?.message}
            multiline={multiline}
            variant="outlined"  
          />
        )}
      />
    </div>
  );
}
