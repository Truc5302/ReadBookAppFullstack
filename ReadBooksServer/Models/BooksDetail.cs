using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BooksAPI.Models
{
    public class BooksDetail
    {
        [Key]
        public Guid BookId { get; set; } 
        [Column(TypeName = "nvarchar(100)")]
        public string Title { get; set; }  = "";
        [Column(TypeName = "nvarchar(100)")]
        public string Author { get; set; }  = "";
        [Column(TypeName = "nvarchar(100)")]
        public string Genre { get; set; }
        [Column(TypeName = "int")]
        public int PublicationYear { get; set; }  = 0;
        [Column(TypeName = "nvarchar(250)")]
        public string Summary { get; set; } = "";
        [Column(TypeName = "datetime")]
        public DateTime  StartDate { get; set; } = DateTime.MinValue;
        [Column(TypeName = "datetime")]
        public DateTime  EndDate { get; set; } = DateTime.MinValue;
        [Column(TypeName = "int")]
        public int Rating { get; set; } = 0;
        
        }
}