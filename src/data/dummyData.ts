export const studentsData = [
  { id: "STU001", name: "Aarav Patel", class: "10", section: "A", contact: "+91 9876543210", email: "aarav.p@example.com" },
  { id: "STU002", name: "Diya Sharma", class: "10", section: "B", contact: "+91 9876543211", email: "diya.s@example.com" },
  { id: "STU003", name: "Kabir Singh", class: "9", section: "A", contact: "+91 9876543212", email: "kabir.s@example.com" },
  { id: "STU004", name: "Ananya Gupta", class: "11", section: "Science", contact: "+91 9876543213", email: "ananya.g@example.com" },
  { id: "STU005", name: "Rohan Verma", class: "12", section: "Commerce", contact: "+91 9876543214", email: "rohan.v@example.com" },
  { id: "STU006", name: "Ishaan Reddy", class: "8", section: "A", contact: "+91 9876543215", email: "ishaan.r@example.com" },
];

export const teachersData = [
  { id: "TCH001", name: "Priya Menon", subject: "Mathematics", experience: "8 Years", email: "priya.m@school.edu" },
  { id: "TCH002", name: "Vikram Malhotra", subject: "Physics", experience: "12 Years", email: "vikram.m@school.edu" },
  { id: "TCH003", name: "Neha Desai", subject: "English", experience: "5 Years", email: "neha.d@school.edu" },
  { id: "TCH004", name: "Arjun Banerjee", subject: "Computer Science", experience: "6 Years", email: "arjun.b@school.edu" },
  { id: "TCH005", name: "Kiran Rao", subject: "History", experience: "15 Years", email: "kiran.r@school.edu" },
];

export const feesData = [
  { id: "FEE001", studentName: "Aarav Patel", amount: 25000, status: "Paid", dueDate: "15 Apr 2026" },
  { id: "FEE002", studentName: "Diya Sharma", amount: 25000, status: "Unpaid", dueDate: "15 Apr 2026" },
  { id: "FEE003", studentName: "Kabir Singh", amount: 22000, status: "Paid", dueDate: "10 Apr 2026" },
  { id: "FEE004", studentName: "Ananya Gupta", amount: 30000, status: "Paid", dueDate: "20 Apr 2026" },
  { id: "FEE005", studentName: "Rohan Verma", amount: 30000, status: "Unpaid", dueDate: "20 Apr 2026" },
];

export const attendanceData = [
  { id: "ATT001", studentName: "Aarav Patel", status: "Present" },
  { id: "ATT002", studentName: "Diya Sharma", status: "Present" },
  { id: "ATT003", studentName: "Kabir Singh", status: "Absent" },
  { id: "ATT004", studentName: "Ananya Gupta", status: "Present" },
  { id: "ATT005", studentName: "Rohan Verma", status: "Present" },
  { id: "ATT006", studentName: "Ishaan Reddy", status: "Absent" },
];

export const resultsData = [
  { id: "RES001", studentName: "Aarav Patel", math: 95, science: 88, english: 92, grade: "A+" },
  { id: "RES002", studentName: "Diya Sharma", math: 82, science: 91, english: 85, grade: "A" },
  { id: "RES003", studentName: "Kabir Singh", math: 75, science: 68, english: 80, grade: "B+" },
  { id: "RES004", studentName: "Ananya Gupta", math: 98, science: 96, english: 94, grade: "A+" },
  { id: "RES005", studentName: "Rohan Verma", math: 65, science: 72, english: 75, grade: "B" },
];

export const noticesData = [
  { id: "NOT001", title: "Summer Vacation Dates", date: "10 Apr 2026", description: "The school will remain closed for summer vacation from 1st May to 30th June." },
  { id: "NOT002", title: "Annual Sports Meet", date: "05 Apr 2026", description: "The annual sports meet will be held on 25th April. Students are requested to submit their names to class teachers." },
  { id: "NOT003", title: "PTM Schedule", date: "01 Apr 2026", description: "Parent-Teacher Meeting for classes 9 to 12 is scheduled for 18th April." },
];

export const dashboardStats = {
  totalStudents: 1250,
  totalTeachers: 85,
  feesCollected: 15420000,
  attendancePercentage: 92.5,
};

export const chartData = [
  { name: 'Jan', fees: 4000000, expenses: 2400000 },
  { name: 'Feb', fees: 3000000, expenses: 1398000 },
  { name: 'Mar', fees: 2000000, expenses: 9800000 },
  { name: 'Apr', fees: 2780000, expenses: 3908000 },
  { name: 'May', fees: 1890000, expenses: 4800000 },
  { name: 'Jun', fees: 2390000, expenses: 3800000 },
  { name: 'Jul', fees: 3490000, expenses: 4300000 },
];
