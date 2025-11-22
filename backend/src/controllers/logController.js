const { Log } = require('../models');
const { Op } = require('sequelize');

const getLogs = async (req, res, next) => {
  try {
    const { userId, action, startDate, endDate } = req.query;
    const where = {
      organisation_id: req.user.orgId
    };

    if (userId) {
      where.user_id = userId;
    }

    if (action) {
      where.action = action;
    }

    if (startDate || endDate) {
      where.timestamp = {};
      if (startDate) {
        where.timestamp[Op.gte] = new Date(startDate);
      }
      if (endDate) {
        where.timestamp[Op.lte] = new Date(endDate);
      }
    }

    const logs = await Log.findAll({
      where,
      order: [['timestamp', 'DESC']],
      limit: 1000 // Limit to prevent huge responses
    });

    res.json(logs);
  } catch (error) {
    next(error);
  }
};

module.exports = { getLogs };

