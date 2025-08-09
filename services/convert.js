const path = require('path');
const { exec } = require('child_process');

const convertPDFToWord = (inputPath, outputPath) => {
    return new Promise((resolve, reject) => {
        const command = `libreoffice --headless --convert-to docx --outdir "${path.dirname(outputPath)}" "${inputPath}"`;
        exec(command, (error) => {
            if (error) reject(error);
            else resolve(outputPath);
        });
    });
};

const convertWordToPDF = (inputPath, outputPath) => {
    return new Promise((resolve, reject) => {
        const command = `libreoffice --headless --convert-to pdf --outdir "${path.dirname(outputPath)}" "${inputPath}"`;
        exec(command, (error) => {
            if (error) reject(error);
            else resolve(outputPath);
        });
    });
};

module.exports = {
    convertPDFToWord,
    convertWordToPDF
};
