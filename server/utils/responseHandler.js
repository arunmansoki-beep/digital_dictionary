// server/utils/responseHandler.js

const successResponse = (res, data = null, message = "Success") => {
    res.json({
        success: true,
        message,
        data
    });
};

const errorResponse = (res, message = "Error", status = 400) => {
    res.status(status).json({
        success: false,
        message
    });
};

module.exports = {
    successResponse,
    errorResponse
};