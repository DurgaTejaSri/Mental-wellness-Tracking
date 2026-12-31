const dashboardModel = require("../models/dashboardModel");

const getDashboard = (req, res) => {

    const user_id = req.user.userId;

    dashboardModel.getDashboard(user_id, (err, dashboard) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: err.sqlMessage || err.message
            });
        }

        return res.status(200).json({
            success: true,
            dashboard
        });

    });

};

module.exports = {
    getDashboard
};