import {test,expect, request} from "@playwright/test";
import { generateToken } from "../../utils/auth";

test("create employee",async({request})=>{
   const token =  await generateToken(request);
   console.log("token in create employee class", token)
    const response = await request.post("https://dev-api.urbuddi.com/v1/OS0001234/employee", {
       headers:{
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
        "Tenantid": "T001",
       },
       data:{ 
  first_name: "Rahul",
  last_name: "Sharma",
  id: "EMP1025",
  mobile_number: "9000000001",
  email: "rahul.sharma@example.com",
  date_of_birth: "1995-06-15",
  joining_date: "2024-01-10",
  qualifications: "B.Tech Computer Science",
  designation: "Software Developer",
  department: "Engineering",
  uan_number: "100000000001",
  address: "123 Sample Street, Hyderabad, Telangana, India",
  blood_group: "O+",
  gender: "Male",
  password: "Test@12345",
  role: "Employee",
  salary: 65000,
  reporting_to: "EMP1001",
  masters: "M.Tech Software Engineering",
  past_experience: "3 years",
  personal_email: "rahul.personal@example.com",
  bank_account_number: "000123456789",
  ifsc: "TEST0001234",
  bank_name: "Example Test Bank",
  employement_status: "Active",
  employee_project_status: "Assigned",
  emergency_contact_name: "Amit Sharma",
  emergency_contact_number: "9000000002"
       },
      
    });
    console.log("response status", response.status());
    const responseBody = await response.json();
    console.log("response Body", responseBody);
    console.log("response status text", response.statusText());
})
