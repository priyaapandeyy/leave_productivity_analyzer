# Leave & Productivity Analyzer

A full-stack web application that analyzes employee attendance, leave usage, and productivity based on uploaded Excel attendance sheets.

## Features

- 📊 **Excel File Upload**: Upload attendance data in Excel format (.xlsx)
- 📅 **Monthly Analysis**: View productivity metrics for any month
- ⏰ **Working Hours Calculation**: 
  - Monday to Friday: 8.5 hours (10:00 AM - 6:30 PM)
  - Saturday: 4 hours (10:00 AM - 2:00 PM)
  - Sunday: Off
- 🏖️ **Leave Tracking**: Automatically detects leaves (2 leaves per month allowed)
- 📈 **Productivity Metrics**: Calculates productivity percentage based on actual vs expected hours
- 📋 **Daily Breakdown**: View detailed daily attendance records

## Tech Stack

- **Frontend**: Next.js 16.x, React 18, TypeScript, Tailwind CSS 4.x
- **Backend**: Next.js API Routes
- **Database**: MongoDB
- **ORM**: Prisma
- **Excel Parsing**: xlsx library

## Prerequisites

- Node.js 18+ and npm
- MongoDB database (local or MongoDB Atlas)
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Leave-and-Productivity-Analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/leave-productivity-analyzer?retryWrites=true&w=majority"
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```
   
   Replace the MongoDB connection string with your own. For local MongoDB:
   ```env
   DATABASE_URL="mongodb://localhost:27017/leave-productivity-analyzer"
   ```

4. **Set up Prisma**
   ```bash
   # Generate Prisma Client
   npm run prisma:generate
   
   # Push schema to database
   npm run prisma:push
   ```

5. **Generate sample Excel file (optional)**
   ```bash
   npm run generate:sample
   ```
   This creates a `sample-attendance.xlsx` file in the root directory for testing.

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Excel File Format

Your Excel file should have the following columns:

| Employee Name | Date       | In-Time | Out-Time |
|---------------|------------|---------|----------|
| John Doe      | 2024-01-01 | 10:00   | 18:30    |
| John Doe      | 2024-01-02 | 10:15   | 18:45    |
| John Doe      | 2024-01-03 |         |          |

### Column Requirements:

- **Employee Name**: Employee's full name
- **Date**: Date in YYYY-MM-DD format or Excel date format
- **In-Time**: Time in HH:mm format (e.g., "10:00" or "10:00 AM")
- **Out-Time**: Time in HH:mm format (e.g., "18:30" or "6:30 PM")

### Notes:

- Missing In-Time or Out-Time on a working day (Monday-Saturday) will be marked as a leave
- Sundays are automatically excluded from working days
- The system supports various column name formats (e.g., "Employee Name", "EmployeeName", "employee_name")

## Business Rules

### Working Hours:
- **Monday to Friday**: 8.5 hours per day (10:00 AM to 6:30 PM)
- **Saturday**: 4 hours (half day from 10:00 AM to 2:00 PM)
- **Sunday**: Off (no working hours expected)

### Leave Policy:
- Each employee is allowed **2 leaves per month**
- Missing attendance on a working day (Monday-Saturday) is automatically marked as a leave

### Productivity Calculation:
```
Productivity = (Actual Worked Hours / Expected Working Hours) × 100
```

Expected hours are calculated based on the number of working days in the selected month.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── upload/          # File upload endpoint
│   │   ├── employees/       # Employee list endpoint
│   │   └── analytics/        # Analytics data endpoint
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Dashboard.tsx        # Analytics dashboard
│   ├── EmployeeSelector.tsx # Employee selection dropdown
│   └── FileUpload.tsx       # File upload component
├── lib/
│   ├── business-rules.ts    # Business logic (working hours, leaves)
│   ├── excel-parser.ts      # Excel file parsing
│   ├── prisma.ts            # Prisma client instance
│   └── utils.ts             # Utility functions
├── prisma/
│   └── schema.prisma        # Database schema
└── scripts/
    └── generate-sample-excel.js  # Script to generate sample Excel file
```

## API Endpoints

### POST `/api/upload`
Upload and process an Excel attendance file.

**Request**: FormData with `file` field

**Response**:
```json
{
  "success": true,
  "message": "Processed 25 attendance records",
  "results": [...]
}
```

### GET `/api/employees`
Get list of all employees.

**Response**:
```json
{
  "employees": [
    { "id": "...", "name": "John Doe" }
  ]
}
```

### GET `/api/analytics?employeeId=...&year=2024&month=1`
Get analytics data for a specific employee and month.

**Query Parameters**:
- `employeeId`: Employee ID (required)
- `year`: Year (default: current year)
- `month`: Month number 1-12 (default: current month)

**Response**:
```json
{
  "employee": { "id": "...", "name": "John Doe" },
  "month": { "year": 2024, "month": 1, "monthName": "January 2024" },
  "metrics": {
    "expectedHours": 170,
    "actualWorkedHours": 153,
    "leavesUsed": 2,
    "maxLeavesAllowed": 2,
    "productivity": 90.0
  },
  "dailyBreakdown": [...]
}
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Deploy to Netlify

1. Build the project: `npm run build`
2. Set up Netlify with the following settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
3. Add environment variables in Netlify dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set:
- `DATABASE_URL`: Your MongoDB connection string
- `NEXT_PUBLIC_APP_URL`: Your production URL

## Development

### Run Prisma Studio
```bash
npm run prisma:studio
```

This opens a GUI to view and edit your database.

### Linting
```bash
npm run lint
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure your MongoDB connection string is correct
- For MongoDB Atlas, whitelist your IP address
- Check that your database user has proper permissions

### Excel Parsing Errors
- Ensure your Excel file has the correct column names
- Check that dates are in a valid format
- Verify that times are in HH:mm format

### Prisma Issues
- Run `npm run prisma:generate` after schema changes
- Run `npm run prisma:push` to sync schema with database

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on GitHub.


