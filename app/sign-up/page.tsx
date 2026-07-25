"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState } from "react";
import  {Eye, EyeOff} from "lucide-react";


export default function SignUp(){
    const [showPassword, setShowPassword] = useState(false);
    return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <Card  className="w-full max-w-md border-gray-200 shadow-lg">
            <CardHeader className="space-y-1">
                <CardTitle className="text 2xl font-bold text-black">Sign UP</CardTitle>
                <CardDescription className="text-gray-600">
                    Create an account to start tracking your application
                </CardDescription>
            </CardHeader>
            <form className="space-y-4">
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-600">Name</Label>
                        <Input 
                            className="border-gray-300 focus:border-primary focus:ring-primary" 
                            type="text" 
                            id="name" placeholder="Gemechis" 
                            required 
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-grey-700" htmlFor="email">Email</Label>
                        <Input 
                            className="border-grey-300 focus:border-primary focus:ring-primary" 
                            type="email" 
                            id="email" 
                            placeholder="example@gmail.com" required 
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-grey-700" htmlFor="name">Password</Label>
                        <div className="relative">
                            <Input
                            className="border-grey-300 focus:border-primary focus:ring-primary pr-10"
                            type={showPassword ? "text" : "password"}
                            id="password"
                            required
                            minLength={8}
                            />

                            <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Sign Up
                    </Button>
                    <p className="text-center text-sm text-grey-600">
                        Already have an account?{" "}
                        <Link className="font-medium text-primary hover:underline" href="/sign-in">Sign In</Link>
                    </p>
                </CardFooter>
            </form>
        </Card>
    </div>
    )
} 