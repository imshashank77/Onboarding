import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    IconButton,
    InputAdornment,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useFormik } from "formik";
import type { FormikHelpers } from "formik";

import * as Yup from "yup";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ------------------ Types ------------------ */
interface LoginFormValues {
    email: string;
    password: string;
}

/* ---------------- Validation ---------------- */
const validationSchema: Yup.Schema<LoginFormValues> = Yup.object({
    email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
});
const base64Encode = (obj: object) =>
    btoa(JSON.stringify(obj));

export const createDummyJWT = (payload: Object) => {
    const header = {
        alg: "HS256",
        typ: "JWT",
    };



    return `${base64Encode(header)}.${base64Encode(payload)}.dummy-signature`;
};

/* ---------------- Component ---------------- */
export default function Login(): any {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState<boolean>(false);

    const formik = useFormik<LoginFormValues>({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema,
        validateOnMount: true,
        onSubmit: (
            values: LoginFormValues,
            _helpers: FormikHelpers<LoginFormValues>
        ) => {
            console.log("Login values:", values);
            const payload = {
                ...values,
                userId: 1,
                exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1 hour
            };
            localStorage.setItem("token", createDummyJWT(payload))
            localStorage.setItem("email", values.email)
            navigate("/onboarding");
        },
    });

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            bgcolor="#f4f6f8"
        >
            <Paper elevation={3} sx={{ p: 4, width: 360, borderRadius: 2 }}>
                <Typography variant="h5" textAlign="center" mb={2}>
                    Login
                </Typography>

                <form onSubmit={formik.handleSubmit} noValidate>
                    {/* Email */}
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Email"
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.email && Boolean(formik.errors.email)}
                        helperText={formik.touched.email && formik.errors.email}
                    />

                    {/* Password with show/hide */}
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.password && Boolean(formik.errors.password)}
                        helperText={formik.touched.password && formik.errors.password}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={() =>
                                            setShowPassword((prev: boolean) => !prev)
                                        }
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    {/* Submit */}
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{ mt: 3, py: 1.2 }}
                        disabled={!formik.isValid || !formik.dirty}
                    >
                        Login
                    </Button>
                </form>
            </Paper>
        </Box>
    );
}
