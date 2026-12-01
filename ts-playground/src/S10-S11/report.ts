import type { InvalidEntry, Report, ServiceRequestReportLine, ServiceRequest } from './types';
import { slaHours, isOverdue } from './sla';
// Group the valid requests by status. Inside each group, overdue requests come first.
// Do not mutate the input array.
export function buildReport(validRequests: ServiceRequest[]) {
 
     let serviceRequestReport: ServiceRequestReportLine[] = [];
    
      for(let i = 0; i < validRequests.length; i ++) {
        let sla: number;
        let overdue: boolean;

        sla = slaHours(validRequests[i]?.priority as number)
        overdue = isOverdue(validRequests[i] as ServiceRequest)
        
        serviceRequestReport.push({slaHours: sla, isOverdue: overdue, request: validRequests[i] as ServiceRequest})
      }

      return serviceRequestReport;
}

// Print every status group with its requests, then the invalid items with index, field and message.
export function printReport(report: Report, invalid: readonly InvalidEntry[]): void {
  throw new Error('Not implemented: printReport');
}
