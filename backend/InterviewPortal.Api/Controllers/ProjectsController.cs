using InterviewPortal.Api.Data;
using InterviewPortal.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace InterviewPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ProjectsController : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<ProjectItem>> GetProjects()
    {
        return Ok(SampleDataStore.Projects);
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Manager")]
    public ActionResult<ProjectItem> CreateProject([FromBody] ProjectItem project)
    {
        project.Id = Random.Shared.Next(100, 999);
        return Ok(project);
    }
}