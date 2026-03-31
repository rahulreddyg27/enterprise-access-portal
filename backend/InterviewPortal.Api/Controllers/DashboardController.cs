using InterviewPortal.Api.Data;
using InterviewPortal.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace InterviewPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    [HttpGet("summary")]
    public ActionResult<DashboardSummary> GetSummary()
    {
        var summary = new DashboardSummary
        {
            TotalUsers = SampleDataStore.Users.Count,
            ActiveProjects = SampleDataStore.Projects.Count(p => p.Status == "Active"),
            Applications = SampleDataStore.Applications.Count,
            PendingRequests = SampleDataStore.Applications.Count(a => a.Status == "Pending")
        };

        return Ok(summary);
    }
}