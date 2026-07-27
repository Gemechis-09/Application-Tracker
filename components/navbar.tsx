import { Briefcase } from "lucide-react"
import Link from "next/link";
import  { Button }  from "./ui/button";


export default function Navbar(){
    return (
    <nav className="border-b border-grey-200 bg-white">
        <div className="container mx-auto flex justify-between h-16 items-center px-4">
            <Link href="/" className="flex gap-2 items-center font-semibold text-primary">
                <Briefcase />
                Job Tracker
            </Link>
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
        </div>
    </nav>
    );
}