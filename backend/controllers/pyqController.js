const Pyq = require('../models/Pyq');
const fs = require('fs');
const path = require('path');

// Upload a new PYQ
exports.uploadPyq = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { exam, subject, year } = req.body;

    // Validate required fields
    if (!exam || !subject || !year) {
      return res.status(400).json({ error: 'Exam, subject, and year are required' });
    }

    // Create new PYQ document
    const pyq = new Pyq({
      exam,
      subject,
      year: parseInt(year),
      filename: req.file.filename,
      originalName: req.file.originalname,
      fileSize: req.file.size
    });

    await pyq.save();

    res.status(201).json({
      message: 'PYQ uploaded successfully',
      pyq
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload PYQ' });
  }
};

// Search and filter PYQs
exports.searchPyqs = async (req, res) => {
  try {
    const { exam, subject, year } = req.query;
    
    // Build filter object
    const filter = {};
    if (exam) filter.exam = exam;
    if (subject) filter.subject = subject;
    if (year) filter.year = parseInt(year);

    const pyqs = await Pyq.find(filter).sort({ uploadDate: -1 });
    
    res.json({
      count: pyqs.length,
      pyqs
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Failed to search PYQs' });
  }
};

// Get all PYQs
exports.getAllPyqs = async (req, res) => {
  try {
    const pyqs = await Pyq.find().sort({ uploadDate: -1 });
    res.json({
      count: pyqs.length,
      pyqs
    });
  } catch (error) {
    console.error('Get all error:', error);
    res.status(500).json({ error: 'Failed to get PYQs' });
  }
};

// Download a PYQ file
exports.downloadPyq = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Download request for PYQ ID:', id);
    
    const pyq = await Pyq.findById(id);
    
    if (!pyq) {
      console.log('PYQ not found in database for ID:', id);
      return res.status(404).json({ error: 'PYQ not found' });
    }

    console.log('Found PYQ:', pyq.filename, 'Original name:', pyq.originalName);
    
    // Use absolute path resolution
    const uploadsDir = path.resolve(__dirname, '..', 'uploads');
    const filePath = path.join(uploadsDir, pyq.filename);
    
    console.log('Uploads directory:', uploadsDir);
    console.log('File path:', filePath);
    console.log('File exists:', fs.existsSync(filePath));
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.error('File not found at path:', filePath);
      return res.status(404).json({ error: 'File not found on server' });
    }

    // Get file stats for debugging
    const stats = fs.statSync(filePath);
    console.log('File size:', stats.size, 'bytes');

    // Set proper headers for file download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${pyq.originalName}"`);
    res.setHeader('Content-Length', stats.size);
    
    // Stream the file
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
    
    fileStream.on('error', (error) => {
      console.error('File stream error:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Error reading file' });
      }
    });
    
    fileStream.on('end', () => {
      console.log('File download completed successfully');
    });
    
  } catch (error) {
    console.error('Download error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to download file' });
    }
  }
};

// Delete a PYQ
exports.deletePyq = async (req, res) => {
  try {
    const { id } = req.params;
    const pyq = await Pyq.findById(id);
    
    if (!pyq) {
      return res.status(404).json({ error: 'PYQ not found' });
    }

    // Delete file from uploads folder
    const filePath = path.join(__dirname, '..', 'uploads', pyq.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from database
    await Pyq.findByIdAndDelete(id);

    res.json({ message: 'PYQ deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete PYQ' });
  }
};
