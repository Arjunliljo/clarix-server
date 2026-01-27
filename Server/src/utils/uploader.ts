import { S3Client } from "@aws-sdk/client-s3";
import multer from "multer";
import multerS3 from "multer-s3";
import { ApiError } from "./ApiError";

// Initialize S3 Client for Digital Ocean Spaces
export const s3Client = new S3Client({
    region: process.env.DO_SPACES_REGION || "sgp1",
    endpoint: process.env.DO_SPACES_ENDPOINT || "https://sgp1.digitaloceanspaces.com",
    credentials: {
        accessKeyId: process.env.DO_SPACES_ACCESS_KEY || "DO00DHYRJV8QXLULRKUA",
        secretAccessKey: process.env.DO_SPACES_SECRET_KEY || "OQtJa5XyXaD6/dj4vIIwU0ijZzjThDW+iD8Iyeh/ga0",
    },
    forcePathStyle: false,
});


const sanitizeFilename = (filename: string): string => {
    return filename
        .replace(/\s+/g, "-")
        .replace(/[^a-zA-Z0-9.-]/g, "");
};


const createUploader = (
    module: string,
    allowedTypes: string[] = ["application/pdf", "image/jpeg", "image/jpg", "image/png", "image/webp"],
    maxSize: number = 10 * 1024 * 1024
) => {
    return multer({
        storage: multerS3({
            s3: s3Client,
            bucket: process.env.DO_SPACES_BUCKET || "xalesassets",
            contentType: multerS3.AUTO_CONTENT_TYPE,
            acl: "public-read",

            key: function (req: any, file: any, cb: any) {
                const category = req.body.category || "documents";
                const entityId = req.body.entityId || "general";

                const timestamp = Date.now();
                const sanitizedName = sanitizeFilename(file.originalname);
                const filename = `${timestamp}-${sanitizedName}`;

                // Structure: {module}/{entityId}/{category}/{filename}
                const fullPath = `${module}/${entityId}/${category}/${filename}`;

                cb(null, fullPath);
            },

            metadata: function (req: any, file: any, cb: any) {
                cb(null, {
                    fieldName: file.fieldname,
                    originalName: file.originalname,
                    module: module,
                });
            },
        }),

        limits: { fileSize: maxSize },

        fileFilter: (req: any, file: any, cb: any) => {
            if (!file || !file.mimetype) {
                cb(new ApiError(400, "No file provided or invalid file"), false);
                return;
            }

            if (allowedTypes.includes(file.mimetype)) {
                cb(null, true);
            } else {
                const allowedExtensions = allowedTypes
                    .map(type => {
                        const parts = type.split('/');
                        return parts[1]?.toUpperCase() || '';
                    })
                    .filter(ext => ext)
                    .join(', ');
                cb(
                    new ApiError(
                        400,
                        `Invalid file type. Only ${allowedExtensions} files are allowed.`
                    ),
                    false
                );
            }
        },
    });
};

// ==================== COLLEGE UPLOADERS ====================

export const collegeLogoUploader = createUploader(
    "colleges",
    ["image/jpeg", "image/jpg", "image/png", "image/webp"],
    5 * 1024 * 1024 // 5MB
);


export const collegeBrochureUploader = createUploader(
    "colleges",
    ["application/pdf"],
    10 * 1024 * 1024 // 10MB
);


export const collegeImagesUploader = createUploader(
    "colleges",
    ["image/jpeg", "image/jpg", "image/png", "image/webp"],
    5 * 1024 * 1024 // 5MB per image
);


export const collegeDocumentsUploader = createUploader(
    "colleges",
    ["application/pdf"],
    10 * 1024 * 1024 // 10MB
);


export const collegeFilesUploader = createUploader(
    "colleges",
    ["image/jpeg", "image/jpg", "image/png", "image/webp", "application/pdf"],
    10 * 1024 * 1024 // 10MB max
);


export const courseDocumentsUploader = createUploader(
    "courses",
    ["application/pdf"],
    10 * 1024 * 1024
);


export const courseImagesUploader = createUploader(
    "courses",
    ["image/jpeg", "image/jpg", "image/png", "image/webp"],
    5 * 1024 * 1024
);


export const examDocumentsUploader = createUploader(
    "exams",
    ["application/pdf"],
    10 * 1024 * 1024
);


export const examLogoUploader = createUploader(
    "exams",
    ["image/jpeg", "image/jpg", "image/png", "image/webp"],
    5 * 1024 * 1024 // 5MB
);


export const examFilesUploader = createUploader(
    "exams",
    ["image/jpeg", "image/jpg", "image/png", "image/webp", "application/pdf"],
    10 * 1024 * 1024 // 10MB max
);


export const scholarshipDocumentsUploader = createUploader(
    "scholarships",
    ["application/pdf"],
    10 * 1024 * 1024
);


export const galleryImagesUploader = createUploader(
    "gallery",
    ["image/jpeg", "image/jpg", "image/png", "image/webp"],
    5 * 1024 * 1024
);


export const generalUploader = createUploader(
    "general",
    ["application/pdf", "image/jpeg", "image/jpg", "image/png", "image/webp"],
    10 * 1024 * 1024
);


export const getFileUrl = (key: string): string => {
    const bucket = process.env.DO_SPACES_BUCKET || "clarix-uploads";
    const endpoint = process.env.DO_SPACES_ENDPOINT || "https://sgp1.digitaloceanspaces.com";
    const cleanEndpoint = endpoint.replace("https://", "");
    return `https://${bucket}.${cleanEndpoint}/${key}`;
};
