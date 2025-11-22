const { Employee, Team, Log } = require('../models');

const listEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.findAll({
      where: { organisation_id: req.user.orgId },
      include: [{
        model: Team,
        through: { attributes: [] }
      }],
      order: [['created_at', 'DESC']]
    });

    res.json(employees);
  } catch (error) {
    next(error);
  }
};

const getEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findOne({
      where: {
        id,
        organisation_id: req.user.orgId
      },
      include: [{
        model: Team,
        through: { attributes: [] }
      }]
    });

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(employee);
  } catch (error) {
    next(error);
  }
};

const createEmployee = async (req, res, next) => {
  try {
    const { first_name, last_name, email, phone } = req.body;

    const employee = await Employee.create({
      organisation_id: req.user.orgId,
      first_name,
      last_name,
      email,
      phone
    });

    // Log action
    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'employee_created',
      meta: {
        employeeId: employee.id,
        first_name: employee.first_name,
        last_name: employee.last_name
      }
    });

    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, email, phone } = req.body;

    const employee = await Employee.findOne({
      where: {
        id,
        organisation_id: req.user.orgId
      }
    });

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    await employee.update({
      first_name,
      last_name,
      email,
      phone
    });

    // Log action
    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'employee_updated',
      meta: {
        employeeId: employee.id,
        first_name: employee.first_name,
        last_name: employee.last_name
      }
    });

    res.json(employee);
  } catch (error) {
    next(error);
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findOne({
      where: {
        id,
        organisation_id: req.user.orgId
      }
    });

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const employeeData = {
      id: employee.id,
      first_name: employee.first_name,
      last_name: employee.last_name
    };

    await employee.destroy();

    // Log action
    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'employee_deleted',
      meta: employeeData
    });

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
};

