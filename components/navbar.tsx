"use client"

import { Briefcase } from "lucide-react"
import Link from "next/link";
import  { Button }  from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useSession } from "@/lib/auth/auth-client";
import { signOut } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";



export default function Navbar(){
    const {data: session} = useSession();
    const router = useRouter();
    return (
    <nav className="border-b border-gray-200 bg-white">
        <div className="container mx-auto flex justify-between h-16 items-center px-4">
            <Link href="/" className="flex gap-2 items-center font-semibold text-primary">
                <Briefcase />
                Job Tracker
            </Link>
            {session?.user ?
            <>
                <Link href="/dashboard">
                    <Button className="text-gray-700 hover:text-black" variant="ghost">Dashboard</Button>
                </Link>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary text-white">
                            {session.user.name[0].toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-56" align="end">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">{session.user.name}</p>
                                <p className="text-xs leading-none text-muted-foreground">{session.user.email}</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuItem onClick={async () => {const result = await signOut()
                                if(result.data){
                                    router.push("/sign-in");
                                }
                            }

                            }>
                                Logout
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </> : 
            <>
                <div className="flex items-center gap-4">
                    <Link href='/sign-in'>
                        <Button variant="ghost" className="text-grey-700 hover:text-black">
                            Login    
                        </Button> 
                    </Link>
                    <Link href='/sign-up'>
                        <Button className="bg-primary hover:bg-primary/90">
                            Start for free
                        </Button>
                    </Link>
                </div>
            </>}
            
        </div>
    </nav>
    );
}