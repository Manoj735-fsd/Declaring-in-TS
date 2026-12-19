interface Employee {
    id: number;
    name: string;

    salary: number;
    department: string;
    email?: string;
    employeecode?: readonly number;

}
const array: Employee[] = [
    { id: 1, name: "Rahul", salary: 50000, department: "Engineering" },
    { id: 2, name: "Priya", salary: 60000, department: "Marketing" },
    { id: 3, name: "Ankit", salary: 55000, department: "Sales" },
    { id: 4, name: "Sneha", salary: 65000, department: "HR" },
    { id: 5, name: "Rohan", salary: 70000, department: "Finance" },
    { id: 6, name: "Aisha", salary: 75000, department: "IT" },
    { id: 7, name: "Karan", salary: 80000, department: "Operations" }
];
console.log(array);
for (const employee of array) {
    console.log(`ID: ${employee.id}, Name: ${employee.name}, Salary: ${employee.salary}, Department: ${employee.department}`);
}

for (const employee of array) {
    if (employee.salary > 40000) {
        console.log(`ID: ${employee.id}, Name: ${employee.name}, Salary: ${employee.salary}, Department: ${employee.department}`);
    }

    else {
        console.log(`ID: ${employee.id}, Name: ${employee.name}, Salary: ${employee.salary}, Department: ${employee.department} - Salary is below threshold`);
    }
}


