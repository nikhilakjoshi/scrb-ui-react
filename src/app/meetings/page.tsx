"use client";

import { useState } from "react";
import { MeetingsTable } from "@/components/meetings/MeetingsTable";
import { Pagination } from "@/components/meetings/Pagination";
import { Header } from "@/components/ui/header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockMeetings } from "@/data/mockMeetings";

export default function MeetingsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const totalItems = mockMeetings.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header />

      <ScrollArea className="flex-1">
        <div className="px-6 pt-4 pb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">My Meetings</h1>

          <div className="bg-white rounded-lg shadow-sm">
            <MeetingsTable
              meetings={mockMeetings}
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
            />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
