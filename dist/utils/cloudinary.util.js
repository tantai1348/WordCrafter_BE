"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFromCloudinary = exports.uploadToCloudinary = void 0;
const cloudinary_1 = require("../configs/cloudinary");
/**
 * Uploads a file buffer to Cloudinary and returns the upload result.
 * @param fileBuffer The buffer of the file to upload
 * @param folder The folder name on Cloudinary
 */
const uploadToCloudinary = (fileBuffer, folder = 'wordcrafter') => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary_1.cloudinary.uploader.upload_stream({
            folder: folder,
            resource_type: 'auto',
        }, (error, result) => {
            if (error) {
                return reject(error);
            }
            if (!result) {
                return reject(new Error('Cloudinary upload result is undefined'));
            }
            resolve({
                secure_url: result.secure_url,
                public_id: result.public_id,
            });
        });
        uploadStream.end(fileBuffer);
    });
};
exports.uploadToCloudinary = uploadToCloudinary;
/**
 * Deletes an image from Cloudinary by its public ID.
 * @param publicId The public ID of the image to delete
 */
const deleteFromCloudinary = async (publicId) => {
    try {
        return await cloudinary_1.cloudinary.uploader.destroy(publicId);
    }
    catch (error) {
        console.error(`Error deleting image from Cloudinary: ${error.message}`);
        throw error;
    }
};
exports.deleteFromCloudinary = deleteFromCloudinary;
//# sourceMappingURL=cloudinary.util.js.map