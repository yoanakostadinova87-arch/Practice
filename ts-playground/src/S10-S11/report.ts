import type { InvalidEntry, Report, ServiceRequestReportLine, ServiceRequest, CategoryStats } from './types';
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

export function buildCategoryStatistic(validRequests : ServiceRequest[]): CategoryStats[] {
  const grouped = validRequests.reduce<
  Record<string, { count: number; totalHours: number }>
  >((acc, validRequest) => {
    const categoryStats = acc[validRequest.category];

    if (!categoryStats) {
      acc[validRequest.category] = {
        count: 0,
        totalHours: 0,
      };
    }

    acc[validRequest.category]!.count++;
    acc[validRequest.category]!.totalHours += validRequest.hoursOpen;

    return acc;
  }, {});

  return Object.entries(grouped).map(([category, stats]) => ({
    category,
    count: stats.count,
    avgHoursOpen: Number(
      (stats.totalHours / stats.count).toFixed(2)
    ),
  }));
}
