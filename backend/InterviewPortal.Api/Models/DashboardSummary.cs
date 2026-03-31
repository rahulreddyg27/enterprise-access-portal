namespace InterviewPortal.Api.Models;

public class DashboardSummary
{
    public int TotalUsers { get; set; }
    public int ActiveProjects { get; set; }
    public int Applications { get; set; }
    public int PendingRequests { get; set; }
}
