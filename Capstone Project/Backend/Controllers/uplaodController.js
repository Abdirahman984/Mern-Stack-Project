export const uploadFile = (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' })
        }

        res.status(201).json({
            success: true,
            fileUrl: req.file.path
        });
    } catch (error) {
        next(error)
    }
};

