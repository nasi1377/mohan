
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Typography } from '@mui/material';

import CustomTextField from '../components/common/CustomTextField';
import { loginValidationSchema } from '../authValidation';
import type { LoginFormValues } from '../authTypes';

import { login, clearAuthError } from '../authSlice';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';

function LoginForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { status, error } = useAppSelector(
    (state) => state.auth
  );

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      username: '',
      password: '',
    },

    validationSchema: loginValidationSchema,

    onSubmit: async (values) => {
      dispatch(clearAuthError());

      try {
        await dispatch(login(values)).unwrap();

        navigate('/roads', { replace: true });
      } catch {
        // خطا در Redux ذخیره شده و پایین فرم نمایش داده می‌شود.
      }
    },
  });

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        maxWidth: 400,
        margin: 'auto',
      }}
    >
      <Typography variant="h5">
        Login to MONAM
      </Typography>

      {error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      <CustomTextField
        name="username"
        label="Username"
        value={formik.values.username}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={Boolean(
          formik.touched.username && formik.errors.username
        )}
        helperText={
          formik.touched.username
            ? formik.errors.username
            : ''
        }
      />

      <CustomTextField
        name="password"
        label="Password"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={Boolean(
          formik.touched.password && formik.errors.password
        )}
        helperText={
          formik.touched.password
            ? formik.errors.password
            : ''
        }
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        disabled={formik.isSubmitting || status === 'loading'}
      >
        {status === 'loading' ? 'Signing in...' : 'Login'}
      </Button>
    </Box>
  );
}

export default LoginForm;
