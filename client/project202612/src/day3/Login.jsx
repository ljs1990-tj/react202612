import { Box, Stack, TextField, Button, Typography } from "@mui/material";

function Login() {
    return <>
        <Box
            sx={{
                width: 350,
                mx: "auto",
                mt: 5,
                p: 3,
                border: "1px solid #e0e0e0",
                borderRadius: 3,
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
        >
            <Typography variant="h6" fontWeight="bold" mb={3} textAlign="center">
                로그인
            </Typography>

            <Stack spacing={2.5}>
                <TextField
                    fullWidth
                    size="small"
                    label="아이디"
                    variant="outlined"
                />

                <TextField
                    fullWidth
                    size="small"
                    label="비밀번호"
                    type="password"
                    variant="outlined"
                />

                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{
                        mt: 1,
                        py: 1.2,
                        borderRadius: 2,
                        fontWeight: "bold",
                    }}
                >
                    로그인
                </Button>
            </Stack>
        </Box>
    </>
}

export default Login;