import multer from 'multer';

export const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, callback) {
    const allowed = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    if (allowed.includes(file.mimetype) || /\.(csv|xls|xlsx)$/i.test(file.originalname)) return callback(null, true);
    callback(new Error('Unsupported file type'));
  }
});
