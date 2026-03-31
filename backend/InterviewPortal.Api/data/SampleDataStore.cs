using InterviewPortal.Api.Models;

namespace InterviewPortal.Api.Data;

public static class SampleDataStore
{
    public static List<UserItem> Users => new()
    {
        new() { Id = 1, FullName = "Rahul Admin", Email = "admin@portal.com", Role = "Admin", Division = "Corporate" },
        new() { Id = 2, FullName = "Project Manager", Email = "manager@portal.com", Role = "Manager", Division = "Finance" },
        new() { Id = 3, FullName = "Business Viewer", Email = "viewer@portal.com", Role = "Viewer", Division = "Insurance" }
    };

    public static List<ProjectItem> Projects => new()
    {
        new() { Id = 1, Name = "Claims Modernization", Division = "Insurance", Owner = "Anita Rao", Status = "Active" },
        new() { Id = 2, Name = "Finance Risk Hub", Division = "Finance", Owner = "David Kim", Status = "Active" },
        new() { Id = 3, Name = "Customer 360 Portal", Division = "Retail", Owner = "Maria James", Status = "Planned" },
        new() { Id = 4, Name = "HR Operations Suite", Division = "HR", Owner = "John Carter", Status = "Completed" },
        new() { Id = 5, Name = "Marketing Automation", Division = "Marketing", Owner = "Sarah Johnson", Status = "In Progress" },
        new() { Id = 6, Name = "Claims Modernization", Division = "Insurance", Owner = "Anita Rao", Status = "Active" },
        new() { Id = 7, Name = "Finance Risk Hub", Division = "Finance", Owner = "David Kim", Status = "Active" },
        new() { Id = 8, Name = "Customer 360 Portal", Division = "Retail", Owner = "Maria James", Status = "Planned" },
        new() { Id = 9, Name = "HR Operations Suite", Division = "HR", Owner = "John Carter", Status = "Completed" },
        new() { Id = 10, Name = "Marketing Automation", Division = "Marketing", Owner = "Sarah Johnson", Status = "In Progress" },
        new() { Id = 11, Name = "Claims Modernization", Division = "Insurance", Owner = "Anita Rao", Status = "Active" },
        new() { Id = 12, Name = "Finance Risk Hub", Division = "Finance", Owner = "David Kim", Status = "Active" },
        new() { Id = 13, Name = "Customer 360 Portal", Division = "Retail", Owner = "Maria James", Status = "Planned" }
    };

    public static List<ApplicationItem> Applications => new()
    {
    new() { Id = 1, Name = "Salesforce", ProjectName = "Claims Modernization", Environment = "Prod", Status = "Active" },
    new() { Id = 2, Name = "Workday", ProjectName = "Finance Risk Hub", Environment = "QA", Status = "Pending" },
    new() { Id = 3, Name = "ServiceNow", ProjectName = "Customer 360 Portal", Environment = "Prod", Status = "Active" },
    new() { Id = 4, Name = "Azure DevOps", ProjectName = "HR Operations Suite", Environment = "Dev", Status = "Pending" }
    };
}