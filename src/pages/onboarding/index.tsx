import {
    Box,
    Button,
    Stepper,
    Step,
    StepLabel,
    TextField,
    Typography,
    IconButton,
    Paper,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { updateOnboardingData, type OnboardingFormValues } from "./slice";
import { useDispatch, useSelector } from "react-redux";
const STORAGE_KEY = "onboarding_form";

const loadFromLocal = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
};

const saveToLocal = (data: any) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};


/* ---------------- Steps ---------------- */
const steps = ["Basic Info", "Favourite Songs", "Card Info", "Welcome"];

/* ---------------- Validation ---------------- */
const stepOneValidation = Yup.object({
    name: Yup.string().required("Name required"),
    age: Yup.number().required("Age required"),
    email: Yup.string().email().required("Email required"),
    profilePhoto: Yup.mixed().required("Profile photo required"),
});

const stepTwoValidation = Yup.object({
    songs: Yup.array().of(
        Yup.object({
            songName: Yup.string().required("Required"),
            singer: Yup.string().required("Required"),
            category: Yup.string().required("Required"),
        })
    ),
});

const stepThreeValidation = Yup.object({
    card: Yup.object({
        cardNumber: Yup.string()
            .matches(/^\d{16}$/, "Card number must be 16 digits")
            .required("Required"),
        expiry: Yup.string()
            .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "MM/YY format")
            .required("Required"),
        cvv: Yup.string()
            .matches(/^\d{3}$/, "CVV must be 3 digits")
            .required("Required"),
    }),
});


/* ---------------- Component ---------------- */
export default function Onboarding() {
    const savedData = loadFromLocal();
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const { onboardingData } = useSelector((state: any) => state.onboarding)
    const [activeStep, setActiveStep] = useState<number>(
        savedData?.step ?? 0
    );
    const initialValues: OnboardingFormValues = savedData?.values ?? {
        name: "",
        age: "",
        email: localStorage.getItem("email"),
        profilePhoto: null,
        songs: [{ songName: "", singer: "", category: "" }],
        card: {
            cardNumber: "",
            expiry: "",
            cvv: "",
        },
    };


    const getValidationSchema = () => {
        if (activeStep === 0) return stepOneValidation;
        if (activeStep === 1) return stepTwoValidation;
        if (activeStep === 2) return stepThreeValidation
        return Yup.object();
    };
    useEffect(() => {
        if (data?.step == 3 && data?.values?.card?.cvv) {
            dispatch(updateOnboardingData({ onboardingData: data?.values, completed: true }));
        }
    }, []);
    const data = loadFromLocal()
    if (data?.step == 3 && data?.values?.card?.cvv) return <Navigate to="/home" replace />;
    return (
        <Box display="flex" justifyContent="center" mt={4}>
            <Paper sx={{ p: 4, width: 900 }}>
                <Typography variant="h5" mb={3}>
                    User Onboarding
                </Typography>

                <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                    {steps.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>

                <Formik
                    initialValues={initialValues}
                    validationSchema={getValidationSchema()}
                    enableReinitialize
                    onSubmit={(values) => {
                        if (activeStep < steps.length - 1) {
                            setActiveStep((prev) => prev + 1);
                            saveToLocal({ values, step: activeStep + 1 });
                            dispatch(updateOnboardingData({ onboardingData: values }))
                            if (activeStep == 2) dispatch(updateOnboardingData({ completed: true }))
                        } else {
                            console.log("Final Submit", values);
                        }
                    }}
                >
                    {({ values, errors, touched, setFieldValue }) => (
                        <Form>
                            {/* -------- STEP 1 -------- */}
                            {activeStep === 0 && (
                                <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
                                    <TextField
                                        label="Name"
                                        name="name"
                                        value={values.name}
                                        onChange={(e) =>
                                            setFieldValue("name", e.target.value)
                                        }
                                        error={touched.name && Boolean(errors.name)}
                                        helperText={touched.name && errors.name}
                                    />

                                    <TextField
                                        label="Age"
                                        name="age"
                                        type="number"
                                        value={values.age}
                                        onChange={(e) =>
                                            setFieldValue("age", e.target.value)
                                        }
                                        error={touched.age && Boolean(errors.age)}
                                        helperText={touched.age && errors.age}
                                    />

                                    <TextField
                                        label="Email"
                                        name="email"
                                        value={values.email}
                                        onChange={(e) =>
                                            setFieldValue("email", e.target.value)
                                        }
                                        error={touched.email && Boolean(errors.email)}
                                        helperText={touched.email && errors.email}
                                    />

                                    <Button variant="outlined" component="label">
                                        Upload Profile Photo
                                        <input
                                            type="file"
                                            hidden
                                            onChange={(e) => {
                                                const file = e.currentTarget.files?.[0];

                                                const reader: any = new FileReader();

                                                reader.addEventListener('load', function () {
                                                    // Convert image file to base64 string and save to localStorage
                                                    try {

                                                        setFieldValue(
                                                            "profilePhoto",
                                                            reader.result
                                                        )
                                                        // messageArea.textContent = 'Image saved successfully!';
                                                        // displayImage(); // Display the saved image immediately
                                                    } catch (e: any) {
                                                        // Check if the error is due to exceeding the storage quota (approx. 5MB limit)
                                                        console.log(e, "error")
                                                    }
                                                });

                                                reader.readAsDataURL(file);
                                            }

                                            }
                                        />
                                    </Button>
                                </Box>
                            )}

                            {/* -------- STEP 2 -------- */}
                            {activeStep === 1 && (
                                <FieldArray name="songs">
                                    {({ push, remove }) => (
                                        <>
                                            {values.songs.map((_, index) => (
                                                <Box
                                                    key={index}
                                                    display="grid"
                                                    gridTemplateColumns="1fr 1fr 1fr auto"
                                                    gap={2}
                                                    mb={2}
                                                >
                                                    <TextField
                                                        label="Song Name"
                                                        value={values.songs[index].songName}
                                                        onChange={(e) =>
                                                            setFieldValue(
                                                                `songs.${index}.songName`,
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                    <TextField
                                                        label="Singer"
                                                        value={values.songs[index].singer}
                                                        onChange={(e) =>
                                                            setFieldValue(
                                                                `songs.${index}.singer`,
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                    <TextField
                                                        label="Category"
                                                        value={values.songs[index].category}
                                                        onChange={(e) =>
                                                            setFieldValue(
                                                                `songs.${index}.category`,
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                    <IconButton onClick={() => remove(index)}>
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                            ))}
                                            <Button
                                                startIcon={<AddIcon />}
                                                onClick={() =>
                                                    push({ songName: "", singer: "", category: "" })
                                                }
                                            >
                                                Add Song
                                            </Button>
                                        </>
                                    )}
                                </FieldArray>
                            )}

                            {/* -------- STEP 3 -------- */}
                            {activeStep === 2 && (
                                <Paper elevation={3} sx={{ p: 3, maxWidth: 500 }}>
                                    <Typography variant="h6" mb={2}>
                                        Card Information
                                    </Typography>

                                    <Box display="grid" gap={2}>
                                        <TextField
                                            label="Card Number"
                                            placeholder="1234123412341234"
                                            value={values.card.cardNumber}
                                            onChange={(e) =>
                                                setFieldValue("card.cardNumber", e.target.value)
                                            }
                                            error={
                                                touched.card?.cardNumber &&
                                                Boolean(errors.card?.cardNumber)
                                            }
                                            helperText={
                                                touched.card?.cardNumber && errors.card?.cardNumber
                                            }
                                        />

                                        <Box display="flex" gap={2}>
                                            <TextField
                                                label="Expiry (MM/YY)"
                                                placeholder="08/26"
                                                value={values.card.expiry}
                                                onChange={(e) =>
                                                    setFieldValue("card.expiry", e.target.value)
                                                }
                                                error={
                                                    touched.card?.expiry && Boolean(errors.card?.expiry)
                                                }
                                                helperText={
                                                    touched.card?.expiry && errors.card?.expiry
                                                }
                                            />

                                            <TextField
                                                label="CVV"
                                                type="password"
                                                value={values.card.cvv}
                                                onChange={(e) =>
                                                    setFieldValue("card.cvv", e.target.value)
                                                }
                                                error={touched.card?.cvv && Boolean(errors.card?.cvv)}
                                                helperText={touched.card?.cvv && errors.card?.cvv}
                                            />
                                        </Box>
                                    </Box>
                                </Paper>
                            )}

                            {/* -------- STEP 4 -------- */}
                            {activeStep === 3 && (
                                <Box textAlign="center">
                                    <Typography variant="h4" gutterBottom>
                                        🎉 Welcome, {values.name}!
                                    </Typography>

                                    <Typography color="text.secondary" mb={2}>
                                        Your onboarding is complete.
                                    </Typography>

                                    <Typography>
                                        You’ve added <b>{values.songs.length}</b> favourite songs.
                                    </Typography>

                                    <Button
                                        sx={{ mt: 4 }}
                                        variant="contained"
                                        onClick={() => {
                                            // localStorage.removeItem("onboarding_form");
                                            navigate("/home")
                                            // alert("Onboarding Finished 🚀");
                                        }}
                                    >
                                        Finish
                                    </Button>
                                </Box>
                            )}



                            {/* -------- ACTIONS -------- */}
                            <Box mt={4} display="flex" justifyContent="space-between">
                                <Button
                                    disabled={activeStep === 0}
                                    onClick={() => setActiveStep((prev) => prev - 1)}
                                >
                                    Back
                                </Button>
                                <Button type="submit" variant="contained">
                                    {activeStep === steps.length - 1 ? "Submit" : "Next"}
                                </Button>
                            </Box>
                        </Form>
                    )}
                </Formik>
            </Paper>
        </Box>
    );
}
