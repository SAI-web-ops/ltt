import { Alert, Box, Button, Card, CardContent, Chip, Divider, Paper, Stack, TextField, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { loginFailure, loginStart, loginSuccess } from "../store/slices/authSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { loading } = useSelector((s: RootState) => s.auth);
	const error = null; // Mock error state
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [emailError, setEmailError] = useState("");
	const [passwordError, setPasswordError] = useState("");

	const validateEmail = (email: string) => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	};

	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		
		// Reset errors
		setEmailError("");
		setPasswordError("");
		
		// Client-side validation
		let hasErrors = false;
		
		if (!email) {
			setEmailError("Email is required");
			hasErrors = true;
		} else if (!validateEmail(email)) {
			setEmailError("Please enter a valid email");
			hasErrors = true;
		}
		
		if (!password) {
			setPasswordError("Password is required");
			hasErrors = true;
		} else if (password.length < 3) {
			setPasswordError("Password must be at least 3 characters");
			hasErrors = true;
		}
		
		if (hasErrors) return;

		dispatch(loginStart());
		setTimeout(() => {
			if (email === "demo@sih" && password === "demo123") {
				dispatch(loginSuccess({ uid: "demo", email, name: "Demo User" }));
				navigate("/dashboard");
			} else {
				dispatch(loginFailure("Invalid credentials. Please use demo credentials."));
			}
		}, 800);
	};

	const fillDemoCredentials = () => {
		setEmail("demo@sih");
		setPassword("demo123");
		setEmailError("");
		setPasswordError("");
	};

	return (
		<Box 
			display="flex" 
			alignItems="center" 
			justifyContent="center" 
			minHeight="100vh"
			sx={{ 
				background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
				p: 2
			}}
		>
			<Paper sx={{ p: 4, width: 420, borderRadius: 2, boxShadow: 3 }}>
				<Stack spacing={3}>
					{/* Header */}
					<Box textAlign="center">
						<Typography variant="h1" sx={{ mb: 1 }}>⚡</Typography>
						<Typography variant="h4" fontWeight="bold" color="primary">
							LT Fault Detection
						</Typography>
						<Typography variant="subtitle1" color="text.secondary">
							Real-time Line Break Monitoring System
						</Typography>
					</Box>

					{/* Demo Credentials Card */}
					<Card sx={{ bgcolor: 'grey.50', border: '1px dashed', borderColor: 'grey.300' }}>
						<CardContent sx={{ py: 2 }}>
							<Typography variant="subtitle2" color="primary" gutterBottom>
								Demo Credentials
							</Typography>
							<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
								Email: <code>demo@sih</code> | Password: <code>demo123</code>
							</Typography>
							<Button 
								size="small" 
								variant="outlined" 
								onClick={fillDemoCredentials}
								sx={{ mt: 1 }}
							>
								Fill Demo Credentials
							</Button>
						</CardContent>
					</Card>

					{/* Login Form */}
					<Stack component="form" spacing={2} onSubmit={onSubmit}>
						<TextField 
							label="Email Address" 
							type="email" 
							required 
							value={email} 
							onChange={e => {
								setEmail(e.target.value);
								if (emailError) setEmailError("");
							}}
							error={!!emailError}
							helperText={emailError}
							fullWidth 
						/>
						<TextField 
							label="Password" 
							type="password" 
							required 
							value={password} 
							onChange={e => {
								setPassword(e.target.value);
								if (passwordError) setPasswordError("");
							}}
							error={!!passwordError}
							helperText={passwordError}
							fullWidth 
						/>
						
						{error && <Alert severity="error">{error}</Alert>}
						
						<Button 
							type="submit" 
							variant="contained" 
							disabled={loading}
							size="large"
							sx={{ py: 1.5, mt: 2 }}
						>
							{loading ? "Signing in..." : "Sign In"}
						</Button>
					</Stack>

					<Divider />
					
					{/* Footer */}
					<Box textAlign="center">
						<Chip 
							label="SIH 2025 Demo" 
							size="small" 
							color="primary" 
							variant="outlined" 
						/>
					</Box>
				</Stack>
			</Paper>
		</Box>
	);
}

