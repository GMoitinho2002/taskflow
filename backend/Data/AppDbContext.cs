using Microsoft.EntityFrameworkCore;
using TaskFlow.Api.Models;
namespace TaskFlow.Api.Data;
public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{ public DbSet<TaskItem> Tasks => Set<TaskItem>(); }

