# FaultGuard AI - Smart Grid Protection System

A comprehensive AI-powered fault detection and automated isolation system for Low Tension (LT) distribution networks, built for Smart India Hackathon 2025.

## 🚀 Features

### Core Functionalities
- **Real-time Fault Detection**: Continuous monitoring of LT feeders with instant fault alerts
- **Interactive Network Map**: Geographical visualization of LT lines with color-coded status indicators
- **Fault Analytics**: Comprehensive historical data analysis with charts and statistics
- **Automated Isolation**: Intelligent line isolation upon fault detection
- **Multi-type Detection**: Supports line breaks, earth faults, and unknown fault types
- **Confidence Scoring**: ML-based confidence levels for fault detection accuracy

### User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time Notifications**: Browser notifications with sound alerts
- **Advanced Filtering**: Multi-parameter filtering for fault logs
- **Dashboard Overview**: Live system statistics and health monitoring
- **Intuitive Navigation**: User-friendly interface with modern Material-UI design

## 🛠️ Technology Stack

### Frontend Framework
- **React 19** - Modern UI development
- **TypeScript** - Type-safe development
- **Material-UI v5** - Comprehensive component library
- **Vite** - Fast build tool and dev server

### State Management & Data
- **Redux Toolkit** - Predictable state management
- **React-Redux** - React bindings for Redux

### Visualization & Maps
- **Leaflet** - Interactive maps
- **React-Leaflet** - React components for Leaflet
- **Recharts** - Responsive chart library

### Real-time Features
- **WebSocket Simulation** - Real-time data updates
- **Browser Notifications API** - System notifications
- **Audio Context API** - Sound alerts

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   - Navigate to `http://localhost:5173`
   - Use demo credentials: `demo@sih` / `demo123`

### Building for Production

```bash
npm run build
npm run preview
```

## 🔐 Demo Credentials

For testing the application:
- **Email**: `demo@sih`
- **Password**: `demo123`

## 📊 System Features

### Dashboard
- **Live Statistics**: Total lines, active lines, detected faults, isolated lines
- **System Health**: Overall network status with health percentage
- **Real-time Map**: Interactive visualization of LT network
- **Fault Alerts**: Live feed of recent fault detections

### Map Visualization
- **Color-coded Lines**: 
  - 🟢 Green: Operational lines
  - 🔴 Red: Lines with detected faults  
  - ⚫ Gray: Isolated lines
- **Fault Markers**: Custom icons showing fault type and confidence
- **Interactive Popups**: Detailed information on click
- **Legend**: Clear status indicators

### Fault Analytics
- **Historical Data**: Comprehensive fault history with filtering
- **Trend Analysis**: Daily fault patterns and statistics
- **Type Distribution**: Pie chart showing fault type breakdown
- **Performance Metrics**: Response times and accuracy statistics
- **Advanced Filtering**: By feeder, fault type, and status

### Real-time Monitoring
- **Live Simulation**: Automatic fault generation every 5-15 seconds
- **Instant Notifications**: Browser and audio alerts
- **Auto-isolation**: Simulated automatic line isolation (3-7 seconds)
- **Confidence Levels**: 70-100% detection accuracy simulation

## 🎯 Demo Scenarios

### Fault Detection Flow
1. **Detection**: System detects a fault (simulated)
2. **Alert**: Instant notification with sound alert
3. **Visualization**: Fault appears on map with details
4. **Analysis**: View fault confidence and type
5. **Action**: Manual or automatic line isolation
6. **Logging**: Event recorded in historical logs

### User Workflows
- **Monitor Dashboard**: View real-time system status
- **Investigate Faults**: Click map markers for detailed analysis
- **Review History**: Filter and analyze past incidents
- **Manage System**: Manual override capabilities

## 📱 Mobile Responsiveness

The application is fully responsive with:
- **Adaptive Layout**: Optimized for all screen sizes
- **Mobile Navigation**: Collapsible menu for mobile devices
- **Touch-friendly**: Optimized touch targets and interactions
- **Performance**: Smooth experience across devices

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional Material-UI interface
- **Accessibility**: ARIA labels and keyboard navigation
- **Loading States**: Smooth transitions and feedback
- **Error Handling**: Graceful error messages and recovery

## 📈 Performance Metrics

### Simulated Performance
- **Detection Accuracy**: 99.2% average
- **Response Time**: ~2.3 seconds average
- **Auto-isolation Rate**: 98.5%
- **False Positive Rate**: <2%

## 👥 Team & Credits

Developed for Smart India Hackathon 2025
- **Problem Statement**: LT Line Break Detection System
- **Technology**: React, TypeScript, Material-UI
- **Demo Purpose**: Showcase real-time monitoring capabilities

---

**Note**: This is a demonstration application with simulated data for SIH 2025 presentation purposes. The fault detection algorithms and data are mocked for demo clarity and effectiveness.
```
