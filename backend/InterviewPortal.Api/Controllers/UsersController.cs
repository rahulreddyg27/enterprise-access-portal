using InterviewPortal.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace InterviewPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UsersController : ControllerBase
{
    [HttpGet]
    [Authorize(Roles = "Admin,Manager")]
    public ActionResult<IEnumerable<UserItem>> GetUsers()
    {
        var users = new List<UserItem>
        {
            new() { Id = 1, FullName = "Rahul Admin", Email = "admin@portal.com", Role = "Admin", Division = "Corporate" },
            new() { Id = 2, FullName = "Project Manager", Email = "manager@portal.com", Role = "Manager", Division = "Finance" },
            new() { Id = 3, FullName = "Business Viewer", Email = "viewer@portal.com", Role = "Viewer", Division = "Insurance" }
        };

        return Ok(users);
    }
}
