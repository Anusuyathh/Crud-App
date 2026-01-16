using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    public class CustomerController : Controller
    {
        // JSON (In-Memory) Storage
        private static List<Customer> customers = new();
        private static int counter = 1;

        // PAGE
        public IActionResult Index()
        {
            return View();
        }

        // READ
        [HttpGet]
        public IActionResult GetCustomers()
        {
            return Json(customers);
        }

        // CREATE
        [HttpPost]
        public IActionResult AddCustomer(Customer customer)
        {
            customer.Sno = counter++;
            customers.Add(customer);
            return Json(new { success = true });
        }

        // UPDATE
        [HttpPost]
        public IActionResult UpdateCustomer(Customer customer)
        {
            var existing = customers.FirstOrDefault(x => x.Sno == customer.Sno);
            if (existing != null)
            {
                existing.Name = customer.Name;
                existing.Mobile = customer.Mobile;
                existing.Address = customer.Address;
                existing.EmailID = customer.EmailID;
            }
            return Json(new { success = true });
        }

        // DELETE
        [HttpPost]
        public IActionResult DeleteCustomer(int sno)
        {
            var cust = customers.FirstOrDefault(x => x.Sno == sno);
            if (cust != null)
                customers.Remove(cust);

            return Json(new { success = true });
        }
    }
}
