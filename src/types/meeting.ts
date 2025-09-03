export interface Meeting {
  id: string;
  meetingTitle: string;
  dateTime: string;
  expiration: string;
  duration: string;
  interactionType: 'Outbound call' | 'Inbound call';
  scribeStatus: 'PENDING REVIEW' | 'REVIEWED' | 'SCRIBE NOT AVAILABLE' | 'UNABLE TO PROCESS' | 'EXPIRED';
}

export type SortableField = 'meetingTitle' | 'dateTime' | 'expiration' | 'duration' | 'interactionType' | 'scribeStatus';
export type SortDirection = 'asc' | 'desc';