using System;
using System.Data.SqlClient;

class Program
{
    static void Main()
    {
        string connectionString =
            @"Data Source=(localdb)\MSSQLLocalDB;Initial Catalog=MCA129Lab;Integrated Security=True;";

        using (SqlConnection connection = new SqlConnection(connectionString))
        {
            connection.Open();

            string query = "SELECT StudentId, StudentName, Course FROM Students";
            using (SqlCommand command = new SqlCommand(query, connection))
            using (SqlDataReader reader = command.ExecuteReader())
            {
                Console.WriteLine("Students registered in the database:");
                Console.WriteLine("--------------------------------------");

                while (reader.Read())
                {
                    Console.WriteLine(
                        "{0}: {1} - {2}",
                        reader["StudentId"],
                        reader["StudentName"],
                        reader["Course"]);
                }
            }
        }
    }
}
