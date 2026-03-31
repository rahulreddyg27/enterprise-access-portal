using InterviewPortal.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Authorization;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace InterviewPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _configuration;

    public AuthController(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    [HttpPost("login")]
    [AllowAnonymous]
    public ActionResult<LoginResponse> Login([FromBody] LoginRequest request)
    {
        var demoUsers = new List<(string Email, string Password, string FullName, string Role)>
        {
            ("admin@portal.com", "Admin123!", "Rahul Admin", "Admin"),
            ("manager@portal.com", "Manager123!", "Project Manager", "Manager"),
            ("viewer@portal.com", "Viewer123!", "Business Viewer", "Viewer")
        };

        var matchedUser = demoUsers.FirstOrDefault(u =>
            string.Equals(u.Email, request.Email, StringComparison.OrdinalIgnoreCase)
            && u.Password == request.Password);

        if (string.IsNullOrWhiteSpace(matchedUser.Email))
        {
            return Unauthorized(new { message = "Invalid email or password." });
        }

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, matchedUser.FullName),
            new Claim(ClaimTypes.Email, matchedUser.Email),
            new Claim(ClaimTypes.Role, matchedUser.Role)
        };

        var key = _configuration["Jwt:Key"] ?? "SuperSecretInterviewKey123456789";
        var issuer = _configuration["Jwt:Issuer"] ?? "InterviewPortalApi";
        var audience = _configuration["Jwt:Audience"] ?? "InterviewPortalClient";

        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: DateTime.UtcNow.AddHours(2),
            signingCredentials: credentials);

        return Ok(new LoginResponse
        {
            Token = new JwtSecurityTokenHandler().WriteToken(token),
            FullName = matchedUser.FullName,
            Email = matchedUser.Email,
            Role = matchedUser.Role
        });
    }
}