"use client"

import { Dialog, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { DialogContent, DialogHeader } from "./ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";


export default function CreateJobApplicationDialog({columnId,boardId}:{columnId:string; boardId: string}){
    const [open, setOpen] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        company: "",
        position: "",
        location: "",
        salary: "",
        jobUrl: "",
        tags: "",
        description: "",
        notes: "",
    })
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <Button variant="ghost">
                    <Plus />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add job application</DialogTitle>
                    <DialogDescription>
                        Track your job application
                    </DialogDescription>
                </DialogHeader>
                <form className="space-y-4">
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="company">Company <span className="text-destructive">*</span></Label>
                                <Input required id="company"  value={formData.company}
                                       onChange={(e)=>
                                            setFormData({...formData, company: e.target.value})
                                       } />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="position">Position <span className="text-destructive">*</span></Label>
                                <Input required id="position"  value={formData.position}
                                       onChange={(e)=>
                                            setFormData({...formData, position: e.target.value}
                                        )}/>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input required id="location" value={formData.location}
                                onChange={(e)=>
                                    setFormData({...formData, location: e.target.value})
                                }/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="salary">Salary</Label>
                                <Input required id="salary" placeholder="e.g., $100k - $150k" value={formData.salary}
                                    onChange={(e)=>
                                        setFormData({...formData, salary: e.target.value})
                                    }/>
                            </div>
                        </div>
                        <div>
                            <div className="space-y-2">
                                <Label htmlFor="jobUrl">Job URL</Label>
                                <Input required id="jobUrl" placeholder="https://..." value={formData.jobUrl}
                                    onChange={(e)=>
                                        setFormData({...formData, jobUrl: e.target.value})
                                    }/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="tags">Tags (comma-separated)</Label>
                                <Input required id="tags" placeholder="React, Tailwind, High Pay" value={formData.tags}
                                    onChange={(e)=>
                                        setFormData({...formData, tags: e.target.value})
                                    }/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea id="description" rows={3} placeholder="Brief description of the role" value={formData.description}
                                    onChange={(e)=>
                                        setFormData({...formData, tags: e.target.value})
                                    } />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="notes">Notes</Label>
                                <Textarea id="notes" rows={4} value={formData.notes}
                                    onChange={(e)=>
                                        setFormData({...formData, notes: e.target.value})
                                    }/>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" onClick={()=>setOpen(false)} variant="outline">Cancel</Button>
                        <Button type="submit">Add Application</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}