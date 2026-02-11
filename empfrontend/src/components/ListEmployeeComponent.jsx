import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';

const ListEmployeeComponent = () => {
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    const getAllEmployees = () => {
        EmployeeService.getEmployees().then((response) => {
            setEmployees(response.data);
            console.log(response.data);
        }).catch(error => {
            console.log(error);
        });
    };

    const deleteEmployee = (employeeId) => {
       EmployeeService.deleteEmployee(employeeId).then((response) =>{
        getAllEmployees();
       }).catch(error =>{
           console.log(error);
       });
    };

    const updateEmployee = (id) => {
        navigate(`/edit-employee/${id}`);
    };

    return (
        <div className="container" style={{ marginBottom: '100px' }}>
            <h2 className="text-center mt-4"> Employee List </h2>
            
            {/* Added Link to navigate to the Add form */}
            <Link to="/add-employee" className="btn btn-primary mb-2"> 
                Add Employee 
            </Link>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th> Name </th>
                        <th> Age </th>
                        <th> Role </th>
                        <th> Salary </th>
                        <th> City </th>
                        <th> Actions </th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(employee =>
                        <tr key={employee.id}>
                            <td> {employee.name} </td>
                            <td> {employee.age} </td>
                            <td> {employee.role} </td>
                            <td> {employee.salary} </td>
                            <td> {employee.city} </td>
                            <td>
                                {/* Updated with onClick handler for navigation */}
                                <button className="btn btn-info btn-sm" 
                                    onClick={() => updateEmployee(employee.id)}>
                                    Update
                                </button>
                                
                                <button className="btn btn-danger btn-sm ms-2" 
                                    onClick={() => deleteEmployee(employee.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ListEmployeeComponent;