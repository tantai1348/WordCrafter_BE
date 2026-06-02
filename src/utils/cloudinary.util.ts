import { cloudinary } from '../configs/cloudinary';

/**
 * Uploads a file buffer to Cloudinary and returns the upload result.
 * @param fileBuffer The buffer of the file to upload
 * @param folder The folder name on Cloudinary
 */
export const uploadToCloudinary = (
  fileBuffer: Buffer,
  folder: string = 'wordcrafter'
): Promise<{ secure_url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        resource_type: 'auto',
      },
      (error, result) => {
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
      }
    );
    uploadStream.end(fileBuffer);
  });
};

/**
 * Deletes an image from Cloudinary by its public ID.
 * @param publicId The public ID of the image to delete
 */
export const deleteFromCloudinary = async (publicId: string): Promise<any> => {
  try {
    return await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error(`Error deleting image from Cloudinary: ${(error as Error).message}`);
    throw error;
  }
};
