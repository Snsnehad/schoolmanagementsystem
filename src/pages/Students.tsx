import { useState } from "react";
import { Search, Plus, Filter } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/Table";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { studentsData } from "../data/dummyData";

export function Students() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredStudents = studentsData.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Students Directory</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all student records and details.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Student
        </Button>
      </div>

      <Card className="mb-6">
        <div className="p-4 flex gap-4 border-b border-gray-100">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search by name or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" className="shrink-0">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Class & Section</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium text-gray-500">{student.id}</TableCell>
                  <TableCell className="font-semibold text-gray-900">{student.name}</TableCell>
                  <TableCell>
                    Class {student.class} - {student.section}
                  </TableCell>
                  <TableCell>{student.contact}</TableCell>
                  <TableCell className="text-gray-500">{student.email}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="link" size="sm">Edit</Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-gray-500">
                  No students found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Student"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1">
              <label className="text-sm font-medium">Full Name</label>
              <Input placeholder="Enter student name" required />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Class</label>
              <Input placeholder="e.g. 10" required />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Section</label>
              <Input placeholder="e.g. A" required />
            </div>
            <div className="col-span-2 space-y-1">
              <label className="text-sm font-medium">Contact Number</label>
              <Input placeholder="Enter contact" type="tel" required />
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-2 border-t mt-4 border-gray-100">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit">Save Student</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
