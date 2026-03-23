

using Microsoft.EntityFrameworkCore;

namespace BooksAPI.Models
{
    public class BookDetailContext : DbContext
    {
        public BookDetailContext(DbContextOptions<BookDetailContext> options) : base(options)
        {
        }

        public DbSet<BooksDetail> BooksDetails { get; set; }
    }
}