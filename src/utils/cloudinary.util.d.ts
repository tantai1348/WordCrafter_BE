/**
 * Uploads a file buffer to Cloudinary and returns the upload result.
 * @param fileBuffer The buffer of the file to upload
 * @param folder The folder name on Cloudinary
 */
export declare const uploadToCloudinary: (fileBuffer: Buffer, folder?: string) => Promise<{
    secure_url: string;
    public_id: string;
}>;
/**
 * Deletes an image from Cloudinary by its public ID.
 * @param publicId The public ID of the image to delete
 */
export declare const deleteFromCloudinary: (publicId: string) => Promise<any>;
//# sourceMappingURL=cloudinary.util.d.ts.map