import { useState } from "react";
import { ReceiptText, Search, CreditCard, ChevronDown } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/Table";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { feesData } from "../data/dummyData";

export function Fees() {
  const [filter, setFilter] = useState("All");

  const filteredFees = feesData.filter(fee => {
    if (filter === "All") return true;
    return fee.status === filter;
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Fee Management</h1>
          <p className="text-sm text-gray-500 mt-1">Track collections and due payments.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search student..." className="pl-9 bg-white" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="bg-gradient-to-br from-primary to-indigo-600 text-white shadow-lg border-0">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Total Expected</p>
                <h3 className="text-3xl font-bold mt-1">₹3,25,000</h3>
              </div>
              <ReceiptText className="w-8 h-8 text-white/50" />
            </div>
          </div>
        </Card>
        <Card className="bg-white hover:shadow-md transition-shadow">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Collected Amount</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-1">₹1,95,000</h3>
              </div>
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <CreditCard className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-right">60% target reached</p>
            </div>
          </div>
        </Card>
        <Card className="bg-white hover:shadow-md transition-shadow">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Pending Dues</p>
                <h3 className="text-3xl font-bold text-red-600 mt-1">₹1,30,000</h3>
              </div>
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                <ReceiptText className="w-6 h-6" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">Due by current month end</p>
          </div>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between rounded-t-xl">
          <h3 className="font-semibold text-gray-700">Detailed Fee Records</h3>
          <div className="relative">
            <select 
              className="appearance-none bg-white border border-gray-300 text-sm font-medium text-gray-700 py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredFees.map((fee) => (
              <TableRow key={fee.id}>
                <TableCell className="font-medium text-gray-500">{fee.id}</TableCell>
                <TableCell className="font-semibold text-gray-900">{fee.studentName}</TableCell>
                <TableCell>₹{fee.amount.toLocaleString()}</TableCell>
                <TableCell>{fee.dueDate}</TableCell>
                <TableCell>
                  <Badge variant={fee.status === "Paid" ? "success" : "danger"}>
                    {fee.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <button className="text-primary text-sm font-medium hover:text-primary-dark hover:underline">
                    {fee.status === "Paid" ? "View Receipt" : "Send Reminder"}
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
