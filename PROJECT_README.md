# College Management System (CollegeHub)

A complete and efficient College Management System built with ReactJS for student dashboard management.

## 🎯 Features

### ✅ Implemented Features

1. **Authentication System**
   - Clean and professional login page
   - Email and roll number validation
   - Protected routes (cannot access dashboard without login)
   - Persistent login using localStorage
   - Demo credentials provided on login page

2. **Student Dashboard (Home Page)**
   - Welcome message with student name
   - Overview cards showing:
     - Overall Attendance percentage
     - Overall Exam Performance
     - Current Semester information
     - Academic Year
   - Current semester attendance breakdown
   - Current semester exam performance
   - Performance insights with recommendations
   - Quick access links to all sections

3. **Attendance Management**
   - Semester-wise attendance (Semester 1-8)
   - Subject-wise attendance breakdown
   - Visual progress bars for each subject
   - Overall semester attendance percentage
   - Color-coded status indicators:
     - Green (Excellent): ≥85%
     - Yellow (Good): 75-84%
     - Red (Low): <75%
   - Detailed tabular view with attended/total classes

4. **Exam Performance**
   - Semester-wise exam results (Semester 1-8)
   - Overall academic performance percentage
   - Grade system:
     - A+ (90-100%)
     - A (80-89%)
     - B+ (70-79%)
     - B (60-69%)
     - C (50-59%)
     - D (<50%)
   - Performance trend visualization
   - Best performance tracking
   - Detailed semester view with insights

5. **Personal Profile**
   - Student information display:
     - Full Name
     - Email Address
     - Roll Number
     - Department
     - Academic Year
     - Current Semester
     - Phone Number
   - Profile avatar with initials
   - Academic summary cards
   - Read-only format (view only)

6. **Navigation & UI/UX**
   - Sticky navigation bar with logo
   - Active page indicators
   - Mobile responsive design
   - Smooth animations and transitions
   - Clean, professional college-style design
   - Hover effects on interactive elements
   - Loading states
   - Modern gradient backgrounds

## 🛠 Tech Stack

- **Frontend Framework**: ReactJS (Functional Components with Hooks)
- **Routing**: React Router DOM v7
- **State Management**: Context API (AuthContext)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui components
- **Icons**: Lucide React
- **Data**: JSON dummy data (no backend required)
- **Authentication**: Client-side with localStorage persistence

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/                    # Shadcn UI components
│   │   ├── Navbar.jsx             # Navigation bar component
│   │   └── PrivateRoute.jsx       # Protected route wrapper
│   ├── context/
│   │   └── AuthContext.jsx        # Authentication context provider
│   ├── data/
│   │   └── students.json          # Dummy student data
│   ├── pages/
│   │   ├── Login.jsx              # Login page
│   │   ├── Home.jsx               # Dashboard/Home page
│   │   ├── Attendance.jsx         # Attendance records page
│   │   ├── Exams.jsx              # Exam performance page
│   │   └── Profile.jsx            # Student profile page
│   ├── App.js                     # Main app component with routing
│   ├── App.css                    # Custom animations and styles
│   └── index.css                  # Tailwind and global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd /app/frontend
```

2. Dependencies are already installed. If needed, install them:
```bash
yarn install
```

3. Start the development server:
```bash
yarn start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 🔐 Demo Credentials

### Student 1:
- **Email**: rahul.sharma@college.edu
- **Roll Number**: CS2021001

### Student 2:
- **Email**: priya.patel@college.edu
- **Roll Number**: CS2021002

## 📱 Routes

- `/login` - Login page (public)
- `/home` - Dashboard (protected)
- `/attendance` - Attendance records (protected)
- `/exams` - Exam performance (protected)
- `/profile` - Student profile (protected)
- `/` - Redirects to login

## 🎨 Design Features

- **Professional UI**: Clean, modern design suitable for educational institutions
- **Color Scheme**: Blue and white tones with accent colors for different sections
- **Animations**: Smooth fade-in, slide-up, and hover animations
- **Responsive**: Mobile-first design that works on all screen sizes
- **Accessibility**: Proper focus states and ARIA labels
- **Icons**: Lucide React icons (no emoji characters)

## 📊 Data Structure

The application uses dummy JSON data stored in `/src/data/students.json` containing:

- Student personal information
- Semester-wise attendance (8 semesters)
- Subject-wise attendance details
- Semester-wise exam performance
- Overall academic metrics

## 🔒 Authentication Flow

1. User enters email and roll number on login page
2. System validates input format
3. System checks credentials against dummy data
4. On success:
   - User data stored in localStorage
   - User redirected to dashboard
   - All routes become accessible
5. On failure:
   - Error message displayed
   - User remains on login page

## 📈 Key Components

### AuthContext
- Manages authentication state
- Provides login/logout functions
- Persists user data in localStorage
- Protects routes from unauthorized access

### PrivateRoute
- Wrapper component for protected routes
- Checks authentication status
- Redirects to login if not authenticated
- Shows loading state during check

### Navbar
- Displays student name and roll number
- Shows active page indicator
- Provides navigation links
- Logout functionality
- Mobile responsive menu

## 🎯 Features by Page

### Login Page
- Email validation (proper format check)
- Roll number validation (minimum 5 characters)
- Loading state during authentication
- Error messages for invalid credentials
- Demo credentials display
- Smooth animations

### Home/Dashboard
- 4 overview stat cards
- Current semester attendance summary
- Current semester exam performance
- Performance insights with recommendations
- Quick access cards to other sections
- Animated card entrance

### Attendance Page
- Semester tabs (1-8)
- Overall semester attendance percentage
- Subject-wise breakdown table
- Color-coded status badges
- Progress bars for visual representation
- Attendance statistics

### Exams Page
- Overall academic performance summary
- Grade calculation and display
- Performance trend visualization
- Semester-wise detailed view
- Best performance tracking
- Performance insights

### Profile Page
- Personal information cards
- Profile avatar with initials
- Department badge
- Academic summary statistics
- Organized information layout
- Professional card design

## 🔧 Customization

### Adding New Students
Edit `/app/frontend/src/data/students.json` and add new student objects with the required structure.

### Modifying Themes
Update Tailwind configuration in:
- `/app/frontend/tailwind.config.js` (color schemes)
- `/app/frontend/src/index.css` (CSS variables)

### Adding New Routes
1. Create new page component in `/src/pages/`
2. Add route in `/src/App.js`
3. Add navigation link in `/src/components/Navbar.jsx`

## 📝 Notes

- This is a **frontend-only** application with no backend
- Authentication is simulated using dummy JSON data
- Data persists only in localStorage (cleared on cache clear)
- All calculations are done on the client-side
- Perfect for demonstration and portfolio purposes

## ✨ Design Principles Followed

- No emoji icons (used Lucide React icons instead)
- No purple-blue or purple-pink gradients by default
- Professional color palette for educational institution
- Proper spacing and whitespace
- Smooth transitions and micro-animations
- Mobile-responsive layout
- Clean, readable typography
- Consistent design language throughout

## 🎓 Educational Value

This project demonstrates:
- React functional components and hooks
- Context API for state management
- React Router DOM for navigation
- Protected routes implementation
- Client-side authentication
- Responsive design with Tailwind CSS
- Component composition
- Clean code architecture
- Modern UI/UX principles

## 📄 License

This project is created for educational and demonstration purposes.

---

**Built with ❤️ using ReactJS and Tailwind CSS**
