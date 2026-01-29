import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    //@ts-ignore
    Container,

    Grid,
    Card,
    CardContent,
} from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// import Grid from "@mui/material/Grid";

export default function Home() {
    const navigate = useNavigate();
    const { completed } = useSelector((state: any) => state.onboarding)

    return (
        <Box>
            {/* ---------- HEADER ---------- */}
            <AppBar position="static" color="primary">
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Onboarding App
                    </Typography>
                    <Button color="inherit"
                        onClick={() => {
                            navigate("/login")
                            localStorage.clear()
                        }}
                    >
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            {/* ---------- HERO ---------- */}
            <Box
                sx={{
                    background:
                        "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
                    color: "#fff",
                    py: 10,
                }}
            >
                <Container>
                    <Typography variant="h3" gutterBottom>
                        Welcome to Smart Onboarding
                    </Typography>
                    <Typography variant="h6" sx={{ maxWidth: 600 }}>
                        Complete your onboarding in just a few easy steps.
                        Your data is saved automatically and securely.
                    </Typography>

                    {/* <Button
                        variant="contained"
                        color="secondary"
                        size="large"
                        sx={{ mt: 4 }}
                    // onClick={() => navigate("/onboarding")}
                    >
                        Start Onboarding
                    </Button> */}
                </Container>
            </Box>

            {/* ---------- FEATURES ---------- */}
            <Container sx={{ py: 8 }}>
                <Typography variant="h4" align="center" mb={4}>
                    Why Choose Us?
                </Typography>

                <Grid container spacing={4}>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    🚀 Fast Setup
                                </Typography>
                                <Typography color="text.secondary">
                                    Complete onboarding in under 2 minutes with a
                                    step-by-step flow.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    💾 Auto Save
                                </Typography>
                                <Typography color="text.secondary">
                                    Your progress is saved locally — refresh without
                                    losing data.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    🔒 Secure Flow
                                </Typography>
                                <Typography color="text.secondary">
                                    Structured validation and safe handling of user data.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Container>

            {/* ---------- FOOTER CTA ---------- */}
            <Box bgcolor="#f5f5f5" py={6}>
                <Container>
                    <Typography variant="h5" gutterBottom>
                        Ready to get started?
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                    // onClick={() => navigate("/onboarding")}
                    >
                        Begin Onboarding
                    </Button>
                </Container>
            </Box>
        </Box>
    );
}
