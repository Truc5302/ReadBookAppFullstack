using BooksAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BooksAPI.Controllers
{
    [ApiController]
    [Route("api/books")]
    public class BooksController : ControllerBase
    {
        private readonly BookDetailContext _context;
        public BooksController(BookDetailContext context)
        {
            _context = context;
        }

        // Get all books
        [HttpGet]
        public async Task<IActionResult> GetBooks()
        {
            if(_context.BooksDetails == null)
            {
                return NotFound();
            }
            var books = await _context.BooksDetails.ToListAsync();
            return Ok(books);
        }

        // Get a book by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetBook(Guid id)
        {
            var book = await _context.BooksDetails.FindAsync(id);
            if (book == null)
            {
                return NotFound();
            }
            return Ok(book);
        }

        // Add a new book
        [HttpPost]
        public async Task<IActionResult> AddBook(BooksDetail book)
        {
            if(_context.BooksDetails == null)
            {
                return Problem("Entity set 'BookDetailContext.BooksDetails' is null.");
            }
            book.BookId = Guid.NewGuid(); 
            _context.BooksDetails.Add(book);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetBook), new { id = book.BookId }, book);
        }

        // Update an existing book
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBook(Guid id, BooksDetail book)
        {
            if (id != book.BookId)
            {
                return BadRequest();
            }

            _context.Entry(book).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!BookExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // Delete a book
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBook(Guid id)
        {
            var book = await _context.BooksDetails.FindAsync(id);
            if (book == null)
            {
                return NotFound();
            }

            _context.BooksDetails.Remove(book);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        private bool BookExists(Guid id)
        {
            return _context.BooksDetails.Any(e => e.BookId == id);
        }
}
}