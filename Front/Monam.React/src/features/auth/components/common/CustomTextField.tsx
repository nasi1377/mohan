import { TextField } from '@mui/material';

interface CustomTextFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  error?: boolean;
  helperText?: string;
}

function CustomTextField({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  helperText,
}: CustomTextFieldProps) {

  return (
    <TextField
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
      helperText={helperText}
      fullWidth
    />
  );
}

export default CustomTextField;