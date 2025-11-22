const { Team, Employee, EmployeeTeam, Log } = require('../models');

const listTeams = async (req, res, next) => {
  try {
    const teams = await Team.findAll({
      where: { organisation_id: req.user.orgId },
      include: [{
        model: Employee,
        through: { attributes: [] }
      }],
      order: [['created_at', 'DESC']]
    });

    // Add employee count to each team
    const teamsWithCount = teams.map(team => ({
      ...team.toJSON(),
      employeeCount: team.Employees ? team.Employees.length : 0
    }));

    res.json(teamsWithCount);
  } catch (error) {
    next(error);
  }
};

const getTeam = async (req, res, next) => {
  try {
    const { id } = req.params;
    const team = await Team.findOne({
      where: {
        id,
        organisation_id: req.user.orgId
      },
      include: [{
        model: Employee,
        through: { attributes: [] }
      }]
    });

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    res.json(team);
  } catch (error) {
    next(error);
  }
};

const createTeam = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Team name is required' });
    }

    const team = await Team.create({
      organisation_id: req.user.orgId,
      name,
      description
    });

    // Log action
    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'team_created',
      meta: {
        teamId: team.id,
        teamName: team.name
      }
    });

    res.status(201).json(team);
  } catch (error) {
    next(error);
  }
};

const updateTeam = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const team = await Team.findOne({
      where: {
        id,
        organisation_id: req.user.orgId
      }
    });

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    await team.update({
      name,
      description
    });

    // Log action
    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'team_updated',
      meta: {
        teamId: team.id,
        teamName: team.name
      }
    });

    res.json(team);
  } catch (error) {
    next(error);
  }
};

const deleteTeam = async (req, res, next) => {
  try {
    const { id } = req.params;

    const team = await Team.findOne({
      where: {
        id,
        organisation_id: req.user.orgId
      }
    });

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const teamData = {
      teamId: team.id,
      teamName: team.name
    };

    await team.destroy();

    // Log action
    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'team_deleted',
      meta: teamData
    });

    res.json({ message: 'Team deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const assignEmployee = async (req, res, next) => {
  try {
    const { teamId } = req.params;
    const { employeeId, employeeIds } = req.body;

    const team = await Team.findOne({
      where: {
        id: teamId,
        organisation_id: req.user.orgId
      }
    });

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const idsToAssign = employeeIds || [employeeId];
    const assignedEmployees = [];

    for (const empId of idsToAssign) {
      const employee = await Employee.findOne({
        where: {
          id: empId,
          organisation_id: req.user.orgId
        }
      });

      if (!employee) {
        continue;
      }

      // Check if already assigned
      const existing = await EmployeeTeam.findOne({
        where: {
          employee_id: empId,
          team_id: teamId
        }
      });

      if (!existing) {
        await EmployeeTeam.create({
          employee_id: empId,
          team_id: teamId
        });

        assignedEmployees.push(empId);

        // Log action
        await Log.create({
          organisation_id: req.user.orgId,
          user_id: req.user.userId,
          action: 'assigned_employee_to_team',
          meta: {
            employeeId: empId,
            teamId: parseInt(teamId)
          }
        });
      }
    }

    res.json({
      message: 'Employees assigned successfully',
      assignedCount: assignedEmployees.length
    });
  } catch (error) {
    next(error);
  }
};

const unassignEmployee = async (req, res, next) => {
  try {
    const { teamId } = req.params;
    const { employeeId } = req.body;

    // Verify team belongs to organisation
    const team = await Team.findOne({
      where: {
        id: teamId,
        organisation_id: req.user.orgId
      }
    });

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    // Verify employee belongs to organisation
    const employee = await Employee.findOne({
      where: {
        id: employeeId,
        organisation_id: req.user.orgId
      }
    });

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const assignment = await EmployeeTeam.findOne({
      where: {
        employee_id: employeeId,
        team_id: teamId
      }
    });

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    await assignment.destroy();

    // Log action
    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'unassigned_employee_from_team',
      meta: {
        employeeId,
        teamId: parseInt(teamId)
      }
    });

    res.json({ message: 'Employee unassigned successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listTeams,
  getTeam,
  createTeam,
  updateTeam,
  deleteTeam,
  assignEmployee,
  unassignEmployee
};

