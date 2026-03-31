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
        return Ok(new DashboardSummary
        {
            TotalUsers = 128,
            ActiveProjects = 18,
            Applications = 42,
            PendingRequests = 9
        });
    }
}
