import { useState } from "react";
import { CheckCircle2, XCircle, Calendar as CalendarIcon, Save } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/Table";
import { Button } from "../components/ui/Button";
import { attendanceData } from "../data/dummyData";

export function Attendance() {
  const [data, setData] = useState(attendanceData);

  const toggleStatus = (id: string, currentStatus: string) => {
    setData(data.map(item => {
      if (item.id === id) {
        return { ...item, status: currentStatus === "Present" ? "Absent" : "Present" };
      }
      return item;
    }));
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Record Attendance</h1>
          <p className="text-sm text-gray-500 mt-1">Class 10 - Section A</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
          <CalendarIcon className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{getTodayDate()}</span>
        </div>
      </div>

      <Card className="mb-6">
        <div className="p-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
          <div className="flex gap-4 text-sm font-medium">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              Present: {data.filter(d => d.status === "Present").length}
            </div>
            <div className="flex items-center gap-2 text-red-600">
              <XCircle className="w-5 h-5" />
              Absent: {data.filter(d => d.status === "Absent").length}
            </div>
          </div>
          <Button className="w-full sm:w-auto">
            <Save className="w-4 h-4" />
            Save Attendance
          </Button>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Roll No.</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium text-gray-500">{student.id}</TableCell>
                <TableCell className="font-semibold text-gray-900">{student.studentName}</TableCell>
                <TableCell className="text-right">
                  <button
                    onClick={() => toggleStatus(student.id, student.status)}
                    className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                      student.status === "Present"
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-red-100 text-red-700 hover:bg-red-200"
                    }`}
                  >
                    {student.status === "Present" ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Present
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 mr-2" /> Absent
                      </>
                    )}
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
