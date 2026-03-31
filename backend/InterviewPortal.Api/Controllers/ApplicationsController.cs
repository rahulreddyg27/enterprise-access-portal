using InterviewPortal.Api.Data;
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
        return Ok(SampleDataStore.Applications);
    }
}