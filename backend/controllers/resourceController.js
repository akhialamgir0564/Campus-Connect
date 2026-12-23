
const Resource = require("../models/Resource");

// Upload Resource
exports.createResource = async (req, res) => {
  try {
    const { title, description, subject, fileUrl, group } = req.body;

    if (!title || !subject || !fileUrl) {
      return res.status(400).json({
        success: false,
        message: "Title, subject and file URL are required",
      });
    }

    const resource = await Resource.create({
      title,
      description,
      subject,
      fileUrl,
      group: group || null,
      uploadedBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Resource uploaded successfully",
      resource,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Resources
exports.getAllResources = async (req, res) => {
  try {
    const resources = await Resource.find()
      .populate("uploadedBy", "name email")
      .populate("group", "name subject")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      resources,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Resource
exports.getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate("uploadedBy", "name email")
      .populate("group", "name subject");

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Resource not found",
      });
    }

    res.status(200).json({
      success: true,
      resource,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Resource
exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Resource not found",
      });
    }

    if (resource.uploadedBy.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete this resource",
      });
    }

    await resource.deleteOne();

    res.status(200).json({
      success: true,
      message: "Resource deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
