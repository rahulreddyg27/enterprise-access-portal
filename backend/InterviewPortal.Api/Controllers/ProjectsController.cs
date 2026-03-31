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
        var projects = new List<ProjectItem>
        {
            new() { Id = 1, Name = "Claims Modernization", Division = "Insurance", Owner = "Anita Rao", Status = "Active" },
            new() { Id = 2, Name = "Finance Risk Hub", Division = "Finance", Owner = "David Kim", Status = "Active" },
            new() { Id = 3, Name = "Customer 360 Portal", Division = "Retail", Owner = "Maria James", Status = "Planned" },
            new() { Id = 4, Name = "HR Operations Suite", Division = "HR", Owner = "John Carter", Status = "Completed" }
        };

        return Ok(projects);
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Manager")]
    public ActionResult<ProjectItem> CreateProject([FromBody] ProjectItem project)
    {
        project.Id = Random.Shared.Next(100, 999);
        return Ok(project);
    }
}
