
# SKYNITY - Hotspot Management System

Professional admin dashboard for managing wireless hotspots, users, packages, and revenue. Built with React, TypeScript, Tailwind CSS, and Recharts.

**Original Figma Design:** https://www.figma.com/design/McgRA4YyfJI9DVxxKPsH3y/Admin-Dashboard-for-Hotspot

## Features

✨ **Dashboard Overview**
- Real-time system metrics (hotspots, users, revenue)
- Network traffic monitoring (Upload/Download Mbps)
- Activity logs with user sessions
- System date/time and uptime tracking

🔥 **Active Hotspots**
- Real-time hotspot status and signal strength
- Connected users monitoring
- Bandwidth usage tracking
- User session details (IP, device, data usage)

📦 **Package Management**
- Create and manage internet packages
- Live editing capabilities
- Pricing and data limit configuration
- Active/Inactive status toggle

🎫 **Vouchers & Portal**
- Voucher management system
- Portal template editor
- Portal settings configuration

📊 **Reports & Analytics**
- Traffic reports
- User activity reports
- Revenue analytics

🎨 **User Interface**
- Dark/Light mode toggle
- Responsive design (mobile, tablet, desktop)
- Professional gradient styling
- Smooth animations and transitions

## Installation

### Prerequisites
- Node.js 18+ or Docker

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Development server runs at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Docker Deployment

### Using Docker Compose (Recommended)

```bash
# Build and start the container
docker-compose up -d

# Stop the container
docker-compose down

# View logs
docker-compose logs -f
```

Application runs at `http://localhost:5173`

### Using Docker Directly

```bash
# Build the image
docker build -t skynity-hotspot .

# Run the container
docker run -d -p 5173:5173 --name skynity skynity-hotspot

# Stop the container
docker stop skynity
docker rm skynity
```

### Docker Environment Variables

- `NODE_ENV=production` - Sets Node environment to production
- Port `5173` - Application port (configurable in docker-compose.yml)

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── pages/
│   │   │   ├── DashboardOverview.tsx      # Main dashboard with metrics & charts
│   │   │   ├── HotspotActive.tsx          # Active hotspots monitoring
│   │   │   ├── ActiveUsers.tsx            # Connected users list
│   │   │   ├── Packages.tsx               # Package management
│   │   │   ├── Vouchers.tsx               # Voucher system
│   │   │   ├── Portal.tsx                 # Portal templates
│   │   │   ├── Settings.tsx               # System settings
│   │   │   └── ...
│   │   ├── Dashboard.tsx                  # Page router
│   │   ├── Sidebar.tsx                    # Navigation menu
│   │   ├── Header.tsx                     # Top header
│   │   └── ...
│   └── App.tsx                            # Main App component
├── styles/
│   ├── index.css                          # Global styles
│   ├── tailwind.css                       # Tailwind config
│   ├── theme.css                          # Custom theme
│   └── fonts.css                          # Font definitions
└── main.tsx                               # Entry point
```

## Technologies

- **Frontend Framework:** React 18+
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Deployment:** Docker & Docker Compose

## Features Details

### Dashboard (DashboardOverview)
- 4 stat cards (Hotspots Active, Users, Revenue, CPU Load)
- 3 info cards (System Date & Time, Board Information, System Resources)
- Network Traffic AreaChart with dual-axis (Upload/Download in Mbps)
- Activity Log showing user login/logout history
- Dark mode toggle

### Hotspot Active Page
- List of all active hotspots with status indicators
- Real-time user connection monitoring
- Bandwidth and signal strength display
- Individual hotspot configuration
- Connected users session details

### Package Management
- Create/Edit/Delete packages
- Set pricing, duration, and data limits
- Live editing with Save/Cancel actions
- Active/Inactive toggle

### Dark Mode
- Available on all pages
- Persistent toggle functionality
- Optimized color schemes for both modes

## API Integration Ready

The application is structured to easily integrate with backend APIs:
- RESTful endpoint integration points
- Mock data for demo purposes
- Easy swap from mock to real API calls

## Performance

- Optimized Vite build with code splitting
- Lazy loading for routes
- Responsive charts with RechartS
- Dark mode without page reload

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

This is a professional admin dashboard template. Feel free to customize and extend features as needed.

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or feature requests, please create an issue in the repository.

---

**Version:** 1.0.0  
**Last Updated:** February 2026  
**Status:** ✅ Production Ready

  