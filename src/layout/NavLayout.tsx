import { 
	AppBar, 
	Box, 
	Button, 
	Toolbar, 
	Typography, 
	Avatar, 
	Menu, 
	MenuItem, 
	IconButton,
	Chip,
	useTheme,
	useMediaQuery
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { logout } from "../store/slices/authSlice";
import { useState } from "react";

export default function NavLayout({ children }: { children: React.ReactNode }) {
	const dispatch = useDispatch();
	const location = useLocation();
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down('md'));
	const user = useSelector((s: RootState) => s.auth.user);
	const { faults } = useSelector((s: RootState) => s.faults);
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

	const activeFaults = faults.filter(f => !f.isIsolated).length;
	const isLoginPage = location.pathname === '/login';

	const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleLogout = () => {
		dispatch(logout());
		handleClose();
	};

	if (isLoginPage) {
		return <Box>{children}</Box>;
	}

	return (
		<Box>
			<AppBar position="sticky" elevation={1}>
				<Toolbar>
					<Box display="flex" alignItems="center" sx={{ flexGrow: 1 }}>
						<Typography variant="h6" fontWeight="bold" sx={{ mr: 3 }}>
							🛡️ FaultGuard AI
						</Typography>
						
						{!isMobile && (
							<Box display="flex" gap={1}>
								<Button 
									color="inherit" 
									component={RouterLink} 
									to="/dashboard"
									variant={location.pathname === '/dashboard' ? 'outlined' : 'text'}
									sx={{ 
										borderColor: 'rgba(255,255,255,0.3)',
										'&:hover': { borderColor: 'rgba(255,255,255,0.5)' }
									}}
								>
									Dashboard
								</Button>
								<Button 
									color="inherit" 
									component={RouterLink} 
									to="/logs"
									variant={location.pathname === '/logs' ? 'outlined' : 'text'}
									sx={{ 
										borderColor: 'rgba(255,255,255,0.3)',
										'&:hover': { borderColor: 'rgba(255,255,255,0.5)' }
									}}
								>
									Logs
								</Button>
							</Box>
						)}
					</Box>

					{/* Active Faults Indicator */}
					{activeFaults > 0 && (
						<Chip 
							label={`${activeFaults} Active Fault${activeFaults > 1 ? 's' : ''}`}
							color="error"
							size="small"
							sx={{ mr: 2 }}
						/>
					)}

					{/* User Menu */}
					{user && (
						<>
							<IconButton
								onClick={handleProfileClick}
								size="small"
								sx={{ ml: 1 }}
								aria-label="account menu"
							>
								<Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
									{user.name.charAt(0)}
								</Avatar>
							</IconButton>
							<Menu
								anchorEl={anchorEl}
								open={Boolean(anchorEl)}
								onClose={handleClose}
								onClick={handleClose}
								transformOrigin={{ horizontal: 'right', vertical: 'top' }}
								anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
							>
								<MenuItem disabled>
									<Box>
										<Typography variant="subtitle2">{user.name}</Typography>
										<Typography variant="caption" color="text.secondary">
											{user.email}
										</Typography>
									</Box>
								</MenuItem>
								{isMobile && [
									<MenuItem key="dashboard" component={RouterLink} to="/dashboard">
										Dashboard
									</MenuItem>,
									<MenuItem key="logs" component={RouterLink} to="/logs">
										Logs
									</MenuItem>
								]}
								<MenuItem onClick={handleLogout}>Logout</MenuItem>
							</Menu>
						</>
					)}
				</Toolbar>
			</AppBar>
			
			<Box sx={{ minHeight: 'calc(100vh - 64px)', bgcolor: 'background.default' }}>
				{children}
			</Box>
		</Box>
	);
}

