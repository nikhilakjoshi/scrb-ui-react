"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Edit, Download } from "lucide-react";
import Markdown from "markdown-to-jsx";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockMeetings } from "@/data/mockMeetings";
import { mockCallReports } from "@/data/mockCallReports";

export default function MeetingDetailsPage() {
  const params = useParams();
  const meetingId = params.id as string;

  const meeting = mockMeetings.find((m) => m.id === meetingId);
  const callReport = mockCallReports.find((r) => r.meetingId === meetingId);

  if (!meeting || !callReport) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Meeting Not Found
          </h1>
          <Link href="/meetings">
            <Button variant="outline">Back to Meetings</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <Header showUserAvatar={true} userInitials="CL" />

      <ScrollArea className="flex-1">
        {/* Meeting Header Bar */}
        <div className="bg-gray-800 text-white mx-6 mt-6 rounded-lg shadow-lg mb-4">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Link href="/meetings">
                    <ArrowLeft className="h-5 w-5 cursor-pointer hover:text-gray-300" />
                  </Link>
                  <h1 className="text-lg font-semibold">
                    {meeting.meetingTitle || `Meeting ${meeting.id}`}
                  </h1>
                </div>
                <div className="flex items-start gap-8 text-gray-300">
                  <div>
                    <div className="text-xs text-gray-400">PROCESSED AS</div>
                    <div className="text-sm">{callReport.processedAs}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">
                      CALL DATE & TIME
                    </div>
                    <div className="text-sm">{meeting.dateTime}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">
                      SCRIBE GENERATION
                    </div>
                    <div className="text-sm">{callReport.scribeGeneration}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">
                      INTERACTION TYPE
                    </div>
                    <div className="text-sm">{meeting.interactionType}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6">
          <div className="flex gap-6">
            {/* Main Content */}
            <div className="flex-1">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Call Report
                  </h2>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Copy Call Report
                    </Button>
                  </div>
                </div>

                {/* Summary Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Call Report
                  </h3>
                  <div className="markdown-body">
                    <Markdown>{callReport.summary}</Markdown>
                  </div>
                </div>

                {/* Key Insights Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Key Insights
                  </h3>
                  <ul className="space-y-2">
                    {callReport.keyInsights.map((insight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-gray-400 mt-2">•</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Items Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Action Items
                  </h3>
                  <ul className="space-y-2">
                    {callReport.actionItems.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-gray-400 mt-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Disclaimer */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    <strong>IMPORTANT DISCLAIMER:</strong> This scribe is
                    powered by AI and may contain errors. Please review all
                    content before using for any client communication or
                    regulatory purposes. All information should be independently
                    verified before relying on it. This summary is not intended
                    to be exhaustive and may not include all material discussed
                    during the meeting.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-80">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Audit Log
                </h3>

                <div className="space-y-4">
                  {callReport.auditLog.map((entry, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">
                            {entry.event}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          {entry.description}
                        </p>
                        <p className="text-xs text-gray-500">
                          {entry.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
