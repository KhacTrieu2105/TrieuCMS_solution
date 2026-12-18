using CMS.Data;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    public class HomeController : Controller
    {
        private readonly ApplicationDbContext _context;

        public HomeController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            // Thống kê
            ViewBag.TotalProducts = _context.Products.Count();

            ViewBag.TotalPosts = _context.Posts.Count();

            ViewBag.TotalCustomers = _context.Customers.Count();

            ViewBag.TotalOrders = _context.Orders.Count();

            ViewBag.TodayOrders = _context.Orders
                .Count(x => x.OrderDate.Date == DateTime.Today);

            // Tổng doanh thu
            ViewBag.TotalRevenue = _context.OrderDetails
                .Sum(x => (decimal?)(x.Quantity * x.UnitPrice)) ?? 0;

            return View();
        }
    }
}