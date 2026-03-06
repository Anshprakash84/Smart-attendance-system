const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/classController');

router.use(protect);
router.get('/', ctrl.getAllClasses);
router.post('/', authorize('admin'), ctrl.createClass);
router.get('/:id', ctrl.getClass);
router.put('/:id', authorize('admin'), ctrl.updateClass);
router.delete('/:id', authorize('admin'), ctrl.deleteClass);
router.post('/:id/enroll', authorize('admin'), ctrl.enrollStudent);
router.post('/:id/unenroll', authorize('admin'), ctrl.unenrollStudent);

module.exports = router;
