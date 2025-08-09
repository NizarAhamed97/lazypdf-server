const path = require("path");
const fs = require("fs");
const { exec } = require("child_process");

// PDF to Word
exports.pdfToWord = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const inputPath = req.file.path;
        const outputPath = path.join(
            __dirname,
            "../uploads",
            `${path.parse(req.file.originalname).name}.docx`
        );

        // Example with LibreOffice for conversion
        exec(
            `libreoffice --headless --convert-to docx --outdir "${path.dirname(
                outputPath
            )}" "${inputPath}"`,
            (error, stdout, stderr) => {
                if (error) {
                    console.error(stderr);
                    return res.status(500).json({ error: "Conversion failed" });
                }
                res.download(outputPath, () => {
                    fs.unlinkSync(inputPath);
                    fs.unlinkSync(outputPath);
                });
            }
        );
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
};

// Word to PDF
exports.wordToPdf = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const inputPath = req.file.path;
        const outputPath = path.join(
            __dirname,
            "../uploads",
            `${path.parse(req.file.originalname).name}.pdf`
        );

        exec(
            `libreoffice --headless --convert-to pdf --outdir "${path.dirname(
                outputPath
            )}" "${inputPath}"`,
            (error, stdout, stderr) => {
                if (error) {
                    console.error(stderr);
                    return res.status(500).json({ error: "Conversion failed" });
                }
                res.download(outputPath, () => {
                    fs.unlinkSync(inputPath);
                    fs.unlinkSync(outputPath);
                });
            }
        );
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
};
