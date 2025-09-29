import AWS from 'aws-sdk';
import path from 'path';

const { S3 } = AWS;

export class S3Client {
    constructor(bucketName) {
        this.bucketName = bucketName;
        this.s3 = new S3({
            region: process.env.AWS_REGION||'eu-north-1',
            credentials: null
        });
    }

    async uploadFile(key, body) {
        let contentType = 'application/octet-stream';
        const ext = path.extname(key).toLowerCase();
        
        if (ext === '.js' || ext === '.jsx') {
            contentType = 'application/javascript';
        } else if (ext === '.json') {
            contentType = 'application/json';
        } else if (ext === '.css') {
            contentType = 'text/css';
        } else if (ext === '.html') {
            contentType = 'text/html';
        }

        const params = {
            Bucket: this.bucketName,
            Key: key,
            Body: body,
            ContentType: contentType,
        };
        
        return this.s3.upload(params).promise();
    }

    async listFiles(prefix = '') {
        const params = {
            Bucket: this.bucketName,
            Prefix: prefix,
        };
        
        const data = await this.s3.listObjectsV2(params).promise();
        return data.Contents || [];
    }

    async deleteFile(key) {
        const params = {
            Bucket: this.bucketName,
            Key: key,
        };
        
        return this.s3.deleteObject(params).promise();
    }
}
