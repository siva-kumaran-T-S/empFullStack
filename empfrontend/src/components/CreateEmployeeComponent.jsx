import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';

const CreateEmployeeComponent = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [role, setRole] = useState('');
    const [salary, setSalary] = useState('');
    const [city, setCity] = useState('');

    const navigate = useNavigate();
    const { id } = useParams(); // This grabs the ID from the URL (/edit-employee/1)

    // Effect to load employee data if we are in "Update" mode
    useEffect(() => {
        if (id) {
            EmployeeService.getEmployeeById(id).then((response) => {
                setName(response.data.name);
                setAge(response.data.age);
                setRole(response.data.role);
                setSalary(response.data.salary);
                setCity(response.data.city);
            }).catch(error => {
                console.log(error);
            });
        }
    }, [id]);

    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();
        const employee = { name, age, role, salary, city };

        if (id) {
            // Update existing employee (PUT)
            EmployeeService.updateEmployee(id, employee).then((response) => {
                navigate('/employees');
            }).catch(error => {
                console.log(error);
            });
        } else {
            // Create new employee (POST)
            EmployeeService.createEmployee(employee).then((response) => {
                navigate('/employees');
            }).catch(error => {
                console.log(error);
            });
        }
    };

    const title = () => {
        return id ? <h2 className="text-center mt-3">Update Employee</h2> : <h2 className="text-center mt-3">Add Employee</h2>;
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="card col-md-6 offset-md-3">
                    {title()}
                    <div className="card-body">
                        <form>
                            <div className="form-group mb-2">
                                <label className="form-label"> Name: </label>
                                <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label className="form-label"> Age: </label>
                                <input type="number" className="form-control" value={age} onChange={(e) => setAge(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label className="form-label"> Role: </label>
                                <input type="text" className="form-control" value={role} onChange={(e) => setRole(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label className="form-label"> Salary: </label>
                                <input type="number" className="form-control" value={salary} onChange={(e) => setSalary(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label className="form-label"> City: </label>
                                <input type="text" className="form-control" value={city} onChange={(e) => setCity(e.target.value)} />
                            </div>
                            <button className="btn btn-success" onClick={(e) => saveOrUpdateEmployee(e)}> Submit </button>
                            <button className="btn btn-danger ms-2" onClick={() => navigate('/employees')}> Cancel </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateEmployeeComponent;