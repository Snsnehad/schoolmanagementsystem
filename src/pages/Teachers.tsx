import { Mail, BookOpen, Clock, Search } from "lucide-react";
import { Card, CardContent, CardFooter } from "../components/ui/Card";
import { teachersData } from "../data/dummyData";
import { Input } from "../components/ui/Input";

export function Teachers() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Faculty Members</h1>
          <p className="text-sm text-gray-500 mt-1">Directory of all teaching staff.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search teachers..." className="pl-9 bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {teachersData.map((teacher, i) => (
          <Card key={teacher.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className={`h-24 ${['bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-rose-500', 'bg-emerald-500'][i % 5]} relative`}>
              <div className="absolute -bottom-8 left-6">
                <div className="w-16 h-16 rounded-xl bg-white p-1 shadow-md">
                  <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center text-xl font-bold text-gray-400">
                    {teacher.name.charAt(0)}
                  </div>
                </div>
              </div>
            </div>
            <CardContent className="pt-12 pb-4">
              <h3 className="font-bold text-lg text-gray-900 leading-tight">{teacher.name}</h3>
              <p className="text-sm text-primary font-medium mt-1">{teacher.subject}</p>
              
              <div className="space-y-3 mt-4">
                <div className="flex items-center text-sm text-gray-600">
                  <BookOpen className="w-4 h-4 mr-2 text-gray-400" />
                  ID: {teacher.id}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2 text-gray-400" />
                  Exp: {teacher.experience}
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-gray-50/50 border-t border-gray-100 p-4">
              <button className="w-full flex items-center justify-center text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 mr-2" />
                Contact Instructor
              </button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
