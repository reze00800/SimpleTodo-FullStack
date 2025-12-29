using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using SimpleTodo.Data;
using SimpleTodo.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace SimpleTodo.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public AuthController(AppDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto request)
        {
            
            if (string.IsNullOrEmpty(request.Username) || string.IsNullOrEmpty(request.Password))
            {
                return BadRequest("Username and Password are required.");
            }

            
            if (await _context.Users.AnyAsync(u => u.Username == request.Username))
            {
                return BadRequest("Username already exists.");
            }

            
            var user = new User
            {
                Username = request.Username,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password) 
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok("User registered successfully!");
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto request)
        {
            
            string cleanName = request.Username.Trim();
            string cleanPass = request.Password.Trim();

            Console.WriteLine($"--- DEBUG LOGIN START ---");
            Console.WriteLine($"1. React sent Username: '{request.Username}' (Length: {request.Username.Length})");
            Console.WriteLine($"2. React sent Password: '{request.Password}' (Length: {request.Password.Length})");

            
            var dbName = _context.Database.GetDbConnection().Database;
            var dataSource = _context.Database.GetDbConnection().DataSource;
            Console.WriteLine($"3. App is connected to: Server={dataSource}, Database={dbName}");

            
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Username == cleanName);

            if (user == null)
            {
                Console.WriteLine("4. RESULT: User was NULL (Not found in this specific database)");

               
                var allUsers = await _context.Users.Select(u => u.Username).ToListAsync();
                Console.WriteLine($"5. Users actually in DB: {string.Join(", ", allUsers)}");

                return BadRequest($"User '{cleanName}' not found. Available users: {string.Join(", ", allUsers)}");
            }

            Console.WriteLine($"4. Found User: {user.Username} (ID: {user.Id})");
            Console.WriteLine($"5. Verifying Password Hash: {user.PasswordHash}");

            if (!BCrypt.Net.BCrypt.Verify(cleanPass, user.PasswordHash))
            {
                Console.WriteLine("6. RESULT: Password Wrong");
                return BadRequest("Invalid password");
            }

            
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_config["JwtSettings:SecretKey"]!);
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[] { new Claim(ClaimTypes.Name, user.Username) }),
                Expires = DateTime.UtcNow.AddDays(7),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return Ok(new { token = tokenHandler.WriteToken(token) });
        }
    }
}