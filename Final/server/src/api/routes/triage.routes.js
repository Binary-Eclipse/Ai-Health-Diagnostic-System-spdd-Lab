const express = require('express');
const multer = require('multer');
const router = express.Router();
const triageController = require('../controllers/triage.controller');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/', upload.single('xray'), triageController.processTriage);

module.exports = router;
