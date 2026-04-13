import { useState } from "react";
import { Plus, Megaphone, Calendar } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { noticesData } from "../data/dummyData";

export function NoticeBoard() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Notice Board</h1>
          <p className="text-sm text-gray-500 mt-1">School announcements and important updates.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Create Notice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {noticesData.map((notice) => (
          <Card key={notice.id} className="hover:shadow-md transition-all duration-200 border-t-4 border-t-primary">
            <CardHeader className="pb-3 border-b border-gray-100 bg-gray-50/30">
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-md">
                  <Megaphone className="w-3.5 h-3.5" />
                  Announcement
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {notice.date}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <h3 className="font-bold text-lg text-gray-900 leading-snug mb-2">{notice.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{notice.description}</p>
            </CardContent>
            <CardFooter className="pt-2">
              <div className="flex justify-between items-center w-full mt-2">
                <span className="text-xs text-gray-400">Ref: {notice.id}</span>
                <button className="text-primary text-sm font-medium hover:underline">Read full</button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        title="Create New Notice"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
          <div className="space-y-1">
            <label className="text-sm font-medium">Notice Title</label>
            <Input placeholder="Enter title" required />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Target Audience</label>
            <select className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
              <option>All Students & Parents</option>
              <option>Teachers Only</option>
              <option>Specific Class</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Description</label>
            <textarea 
              className="flex min-h-[120px] w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-y"
              placeholder="Enter detailed description here..."
              required
            ></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-2 border-t mt-4 border-gray-100">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit">Publish</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
