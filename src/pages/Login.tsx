import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, User, Lock } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export function Login() {
  const [role, setRole] = useState<"admin" | "teacher" | "student">("admin");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8 flex justify-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
          <GraduationCap className="w-10 h-10 text-white" />
        </div>
      </div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Welcome to EduManage
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Sign in to your account
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="shadow-xl border-0 ring-1 ring-gray-200">
          <CardHeader className="pb-4">
            <div className="flex justify-center space-x-2 bg-gray-100 p-1 rounded-lg">
              {(["admin", "teacher", "student"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md capitalize transition-all ${
                    role === r 
                      ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200" 
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <Input 
                    type="email" 
                    placeholder={`Enter ${role} email`}
                    required 
                    className="pl-10 h-11"
                    defaultValue={`${role}@edumanage.com`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <Input 
                    type="password" 
                    placeholder="Enter password" 
                    required 
                    className="pl-10 h-11"
                    defaultValue="password123"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    defaultChecked
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-primary hover:text-primary-dark">
                    Forgot password?
                  </a>
                </div>
              </div>

              <Button type="submit" className="w-full h-11 text-base shadow-md">
                Sign in
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-t border-gray-100 mt-4 bg-gray-50/50 rounded-b-xl">
            <p className="text-sm text-gray-500 pt-2">
              Don't have an account?{" "}
              <a href="#" className="font-medium text-primary hover:text-primary-dark">
                Contact Admin
              </a>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
