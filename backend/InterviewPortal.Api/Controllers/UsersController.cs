using InterviewPortal.Api.Data;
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
        return Ok(SampleDataStore.Users);
    }
}