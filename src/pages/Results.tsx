import { Trophy, Award, Search, Download } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/Table";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { resultsData } from "../data/dummyData";

export function Results() {
  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+": return "success";
      case "A": return "default";
      case "B+": return "warning";
      case "B": return "secondary";
      default: return "default";
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Academic Results</h1>
          <p className="text-sm text-gray-500 mt-1">Mid-Term Examination 2025-26</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4" />
            Export Class Report
          </Button>
          <Button>Publish Results</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white shadow-xl border-0">
          <div className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/80 text-sm font-medium">Class Topper</p>
              <h3 className="text-xl font-bold mt-1">Ananya Gupta</h3>
              <p className="text-xs text-white/70 mt-0.5">96.0%</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Pass Percentage</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">98.5%</h3>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search student name..." className="pl-9 h-9" />
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Roll Number</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead className="text-center">Mathematics</TableHead>
              <TableHead className="text-center">Science</TableHead>
              <TableHead className="text-center">English</TableHead>
              <TableHead className="text-center">Overall Grade</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {resultsData.map((result) => {
              const total = result.math + result.science + result.english;
              const avg = (total / 3).toFixed(1);
              
              return (
                <TableRow key={result.id}>
                  <TableCell className="font-medium text-gray-500">{result.id}</TableCell>
                  <TableCell className="font-semibold text-gray-900">
                    {result.studentName}
                    <div className="text-xs text-gray-500 font-normal">Avg: {avg}%</div>
                  </TableCell>
                  <TableCell className="text-center">{result.math}</TableCell>
                  <TableCell className="text-center">{result.science}</TableCell>
                  <TableCell className="text-center">{result.english}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={getGradeColor(result.grade)}>{result.grade}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <button className="text-primary text-sm font-medium hover:underline">View Card</button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
