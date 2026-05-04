const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {

        if (file.fieldname === 'image') {
            cb(null, 'public/uploads/images/');
        } 
        else if (file.fieldname === 'audio') {
            cb(null, 'public/uploads/audios/');
        } 
        else {
            cb(new Error('Invalid field'), false);
        }
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {

    if (file.fieldname === 'image') {
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files allowed'), false);
        }
    }

    if (file.fieldname === 'audio') {
        if (!file.mimetype.startsWith('audio/')) {
            return cb(new Error('Only audio files allowed'), false);
        }
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;