using InterviewPortal.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace InterviewPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ApplicationsController : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<ApplicationItem>> GetApplications()
    {
        var apps = new List<ApplicationItem>
        {
            new() { Id = 1, Name = "Policy UI", ProjectName = "Claims Modernization", Environment = "Production", Health = "Healthy" },
            new() { Id = 2, Name = "Risk API", ProjectName = "Finance Risk Hub", Environment = "UAT", Health = "Healthy" },
            new() { Id = 3, Name = "Customer Dashboard", ProjectName = "Customer 360 Portal", Environment = "QA", Health = "Warning" },
            new() { Id = 4, Name = "Admin Console", ProjectName = "HR Operations Suite", Environment = "Production", Health = "Healthy" }
        };

        return Ok(apps);
    }
}
