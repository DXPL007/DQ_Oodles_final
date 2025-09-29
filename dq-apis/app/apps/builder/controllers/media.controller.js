const { Media } = require('@models')
const { handleResponse, handleError, getPagination, sortingData, buildSearchFilterQuery, getPagingResults, createUUID } = require('@app/v1/utils')
const fs = require('fs')
const path = require('path')
const { createMedia, updateMedia } = require('../validators/media.validator')
const https = require('https');

// AWS S3 setup
const AWS = require('aws-sdk');


const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION,
});

// S3 upload helper
async function uploadToS3(fileBuffer, s3Key, mimeType) {
    const bucketUrl = 'https://digtalqcubesbucket.s3.eu-north-1.amazonaws.com';
    const uploadUrl = `${bucketUrl}/${s3Key}`;

    console.log('Uploading to:', uploadUrl);

    return new Promise((resolve, reject) => {
        const url = new URL(uploadUrl);

        const options = {
            hostname: url.hostname,
            port: 443,
            path: url.pathname,
            method: 'PUT',
            headers: {
                'Content-Type': mimeType,
                'Content-Length': fileBuffer.length
            }
        };

        const req = https.request(options, (res) => {
            console.log(`Upload response status: ${res.statusCode}`);

            if (res.statusCode >= 200 && res.statusCode < 300) {
                console.log('Upload successful:', uploadUrl);
                resolve(uploadUrl);
            } else {
                reject(new Error(`S3 upload failed: ${res.statusCode} ${res.statusMessage}`));
            }
        });

        req.on('error', (error) => {
            console.error('S3 upload error:', error);
            reject(error);
        });

        req.write(fileBuffer);
        req.end();
    });
}

// Multer memory storage for S3
const multer = require('multer')
const storage = multer.memoryStorage();
exports.upload = multer({ storage });

/**
 * Upload new media (to S3)
 * @param {*} req
 * @param {*} res
 * @returns
 */
exports.uploadMedia = async (req, res) => {
    const { error } = createMedia.validate(req.body)

    if (error) {
        handleError(error, req, res)
        return
    }

    try {
        if (!req.files || req.files.length === 0) {
            return handleError('No files uploaded', req, res)
        }

        const { user_id, project_id } = req.body;

        const mediaData = await Promise.all(req.files.map(async (file) => {
            const s3Key = `media/users/${user_id}/projects/${project_id}/images/${file.originalname}`;
            const s3Url = await uploadToS3(file.buffer, s3Key, file.mimetype);

            return {
                user_id,
                project_id,
                original_name: file.originalname,
                path: s3Url, // Store the S3 URL
                mime_data: file.mimetype,
                created_by: req.headers.user_id
            };
        }));

        await Media.bulkCreate(mediaData);
        handleResponse(res, { message: 'Files uploaded successfully' });
    } catch (error) {
        handleError(error, req, res)
    }
}

exports.getAllMedia = (req, res) => {
    try {
        const { page, per_page, user_id, project_id } = req.query
        const { limit, offset } = getPagination(page, per_page)
        const sortResponse = sortingData(req)

        // Build where clause based on query parameters
        let whereClause = {};

        if (user_id && project_id) {
            // Filter by specific user and project
            whereClause = { user_id, project_id };
        } else if (req.headers.role !== 'admin') {
            // For non-admin users, filter by their user_id from headers
            whereClause = { created_by: req.headers.user_id };
        }

        Media.findAndCountAll({
            where: buildSearchFilterQuery(req, [], whereClause),
            order: [[sortResponse.sortKey, sortResponse.sortValue]],
            limit,
            offset
        }).then(async (data) => {
            handleResponse(res, { data: getPagingResults(data, page, limit) })
        }).catch((error) => {
            handleError(error, req, res)
        })
    } catch (error) {
        handleError(error, req, res)
    }
}

/**
 * Get media object by media ID
 * @param {*} req
 * @param {*} res
 * @returns
 */
exports.getMedia = async (req, res) => {
    try {
        const media = await Media.findByPk(req.params.id)
        if (!media) {
            return handleError('Media not found', req, res)
        }

        handleResponse(res, { data: media })
    } catch (error) {
        handleError(error, req, res)
    }
}

/**
 * Update media by media ID
 * @param {*} req
 * @param {*} res
 * @returns
 */
exports.updateMedia = async (req, res) => {
    try {
        const { id } = req.params
        const media = await Media.findByPk(id)

        if (!media) {
            return handleError('Media not found', req, res)
        }

        const oldFilePath = path.join(__dirname, '../../../../uploads', path.basename(media.path))

        fs.unlinkSync(oldFilePath)

        const newFile = req.file
        const newFilePath = `/media/${media.entity_id}/${newFile.filename}`
        await Media.update({
            original_name: newFile.originalname,
            path: newFilePath,
            mime_data: newFile.mimetype
        }, { where: { id } })

        handleResponse(res, { message: 'Media updated successfully' })
    } catch (error) {
        handleError(error, req, res)
    }
}

/**
 * Delete media by media ID
 * @param {*} req
 * @param {*} res
 * @returns
 */
exports.deleteMedia = async (req, res) => {
    try {
        const { id } = req.params
        const media = await Media.findByPk(id)

        if (!media) {
            return handleError('Media not found', req, res)
        }

        const filePath = path.resolve(__dirname, '../../../../uploads', path.basename(media.path))
        fs.unlinkSync(filePath)

        await Media.destroy({ where: { id } })
        handleResponse(res, { message: 'Media deleted successfully' })
    } catch (error) {
        handleError(error, req, res)
    }
}
