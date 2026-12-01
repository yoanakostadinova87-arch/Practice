export type Status = 'Submitted' | 'In Review' | 'Resolved';
export const STATUSES: readonly Status[] = ['Submitted', 'In Review', 'Resolved'];

export type ServiceRequest = {
  id: number;
  title: string;
  category: string;
  priority: number;
  status: Status;
  hoursOpen: number;
};

export type InvalidEntry = { index: number; field: string; message: string };
export type ServiceRequestReportLine = {
  slaHours: number;
  isOverdue: boolean;
  request: ServiceRequest;
}
export type Report = Record<Status, ServiceRequestReportLine[]>;
export type CategoryStats = {
  category: string;
  count: number;
  avgHoursOpen: number;
};