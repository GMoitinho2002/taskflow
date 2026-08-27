using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Api.Data;
using TaskFlow.Api.Models;
namespace TaskFlow.Api.Controllers;

[ApiController, Route("api/tasks")]
public sealed class TasksController(AppDbContext db) : ControllerBase
{
    [HttpGet] public async Task<ActionResult<List<TaskItem>>> Get([FromQuery] string? status) =>
        await db.Tasks.Where(x => status == null || x.Status == status).OrderBy(x => x.DueDate).ToListAsync();
    [HttpGet("{id:int}")] public async Task<ActionResult<TaskItem>> GetById(int id) =>
        await db.Tasks.FindAsync(id) is { } item ? item : NotFound();
    [HttpPost] public async Task<ActionResult<TaskItem>> Create(TaskItem item)
    { db.Tasks.Add(item); await db.SaveChangesAsync(); return CreatedAtAction(nameof(GetById), new { item.Id }, item); }
    [HttpPut("{id:int}")] public async Task<IActionResult> Update(int id, TaskItem item)
    { if (id != item.Id || !await db.Tasks.AnyAsync(x => x.Id == id)) return NotFound(); db.Entry(item).State = EntityState.Modified; await db.SaveChangesAsync(); return NoContent(); }
    [HttpDelete("{id:int}")] public async Task<IActionResult> Delete(int id)
    { var item = await db.Tasks.FindAsync(id); if (item is null) return NotFound(); db.Remove(item); await db.SaveChangesAsync(); return NoContent(); }
}

