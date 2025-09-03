"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown, RotateCcw, Eye } from "lucide-react";
import { Meeting, SortableField, SortDirection } from "@/types/meeting";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface MeetingsTableProps {
  meetings: Meeting[];
  currentPage: number;
  itemsPerPage: number;
}

export function MeetingsTable({
  meetings,
  currentPage,
  itemsPerPage,
}: MeetingsTableProps) {
  const [sortField, setSortField] = useState<SortableField>("dateTime");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleSort = (field: SortableField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedMeetings = useMemo(() => {
    return [...meetings].sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      // Handle empty strings for meetingTitle
      if (sortField === "meetingTitle") {
        aValue = aValue || "ZZZZZ"; // Empty titles go to bottom
        bValue = bValue || "ZZZZZ";
      }

      if (sortDirection === "asc") {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
  }, [meetings, sortField, sortDirection]);

  const paginatedMeetings = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedMeetings.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedMeetings, currentPage, itemsPerPage]);

  const getStatusBadgeVariant = (status: Meeting["scribeStatus"]) => {
    switch (status) {
      case "PENDING REVIEW":
        return "secondary";
      case "REVIEWED":
        return "default";
      case "SCRIBE NOT AVAILABLE":
        return "destructive";
      case "UNABLE TO PROCESS":
        return "destructive";
      case "EXPIRED":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const SortButton = ({
    field,
    children,
  }: {
    field: SortableField;
    children: React.ReactNode;
  }) => (
    <Button
      variant="ghost"
      className="h-auto p-0 font-medium text-sm text-gray-600 hover:text-gray-900"
      onClick={() => handleSort(field)}
    >
      <span className="flex items-center gap-1">
        {children}
        {sortField === field ? (
          sortDirection === "asc" ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )
        ) : (
          <div className="h-3 w-3" />
        )}
      </span>
    </Button>
  );

  return (
    <div className="shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="font-medium text-gray-700">
              <SortButton field="meetingTitle">Meeting Title</SortButton>
            </TableHead>
            <TableHead className="font-medium text-gray-700">
              <SortButton field="dateTime">Date & Time</SortButton>
            </TableHead>
            <TableHead className="font-medium text-gray-700">
              <SortButton field="expiration">Expiration</SortButton>
            </TableHead>
            <TableHead className="font-medium text-gray-700">
              <SortButton field="duration">Duration</SortButton>
            </TableHead>
            <TableHead className="font-medium text-gray-700">
              <SortButton field="interactionType">Interaction type</SortButton>
            </TableHead>
            <TableHead className="font-medium text-gray-700">
              <SortButton field="scribeStatus">Scribe status</SortButton>
            </TableHead>
            <TableHead className="font-medium text-gray-700">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedMeetings.map((meeting) => (
            <TableRow key={meeting.id} className="hover:bg-gray-50">
              <TableCell className="font-medium">
                <div className="space-y-1">
                  {meeting.meetingTitle ? (
                    <div className="text-gray-900 font-medium">
                      {meeting.meetingTitle}
                    </div>
                  ) : (
                    <div className="text-gray-900 font-medium">
                      Meeting {meeting.id}
                    </div>
                  )}
                  <div className="text-xs text-gray-500">ID: {meeting.id}</div>
                </div>
              </TableCell>
              <TableCell className="text-gray-900">
                {meeting.dateTime}
              </TableCell>
              <TableCell className="text-gray-900">
                {meeting.expiration}
              </TableCell>
              <TableCell className="text-gray-900">
                {meeting.duration}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {meeting.interactionType === "Inbound call" && (
                    <span className="text-blue-600">📞</span>
                  )}
                  <span className="text-gray-900">
                    {meeting.interactionType}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant={getStatusBadgeVariant(meeting.scribeStatus)}
                  className="text-xs"
                >
                  {meeting.scribeStatus}
                </Badge>
              </TableCell>
              <TableCell>
                {meeting.scribeStatus === "UNABLE TO PROCESS" ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-blue-600 border-blue-600 hover:bg-blue-50"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reprocess
                  </Button>
                ) : (
                  <Link href={`/meetings/${meeting.id}`}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-blue-600 border-blue-600 hover:bg-blue-50"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Scribe
                    </Button>
                  </Link>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
