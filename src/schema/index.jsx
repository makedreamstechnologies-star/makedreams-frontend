import * as Yup from "yup";
import YupPassword from 'yup-password';
YupPassword(Yup)

const email_reg = `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,63}$`
// const email_reg = `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.([com]{2,3}|[in]{2}|[org]{2,3})$`
// const email_reg = `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`;

// const FILE_SIZE = 5 * 1024 * 1024; // 5MB
const FILE_SIZE = 200 * 1024; // 200KB
const IMAGE_SIZE = 300 * 1024; // 300KB
const VIDEO_SIZE = 10 * 1024 * 1024; // 10MB
const SUPPORTED_FORMATS_RESUME = ['application/pdf'];
const SUPPORTED_FORMATS_IMAGE = ['image/jpg', 'image/jpeg', 'image/png', 'image/webp'];

const singleImg = Yup.mixed().test("fileSize", "Image for multiple images section is too large. Max 300KB. ",(value) => {
    if (!value) return true;
    if (value instanceof File) {
    return value.size <= IMAGE_SIZE;
    }
    if (value?.path || value?.url) return true;

    return false;
    })
    .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
        if(value === null) return true;
        return (value => {
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        })
    })

export const validationContactSchema = Yup.object({
    full_name : Yup.string().min(2, "Name must have at least 2 letters").max(30, "Name must have at most 30 letters").required("Required"),
    email_address : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
    message: Yup.string().min(10, "Message must have at least 10 letters").max(250, "Message must have at most 250 letters").required("Required"),
})

export const validationSubscribeSchema = Yup.object({
    sub_email : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
})

export const validationApplicateSchema = Yup.object({
    full_name : Yup.string().min(2, "Name must have at least 2 letters").max(30, "Name must have at most 30 letters").required("Required"),
    email_address : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
    phone_number : Yup.number().typeError("Please Enter a valid Phone Number").min(6000000000, "Please Enter a valid Phone Number").max(9999999999, "Please Enter a valid Phone Number").required("Required"),
    it_related: Yup.boolean().oneOf([true]).required("Required"),
    position: Yup.string().required("Required"),
    resume: Yup.mixed().required("Required").test("fileSize", "File size is too large. Max 200KB.", value => value && value.size <= FILE_SIZE).test("fileFormat", "Unsupported file format. Allowed: PDF", value => value && SUPPORTED_FORMATS_RESUME.includes(value.type)),
})

export const validationAdminJobSchema = Yup.object({
    title : Yup.string().min(2, "Title must have at least 2 letters").required("Required"),
    position : Yup.string().required("Required"),
    experience : Yup.string().required("Required"),
    qualification : Yup.string().required("Required"),
    description : Yup.string().required("Required"),
})

export const validationAdminBlogSchema = Yup.object({
    title : Yup.string().min(2, "Title must have at least 2 letters").max(57, "Title must have at most 57 letters").required("Required"),
    full_name : Yup.string().min(2, "Name must have at least 2 letters").required("Required"),
    summary : Yup.string().min(2, "Summary must have at least 2 letters").max(180, "Summary must have at most 180 letters").required("Required"),
    quote : Yup.string().min(2),
    quote_by : Yup.string().min(2).max(25),
    description : Yup.string().required("Required"),
    blog_image: Yup.mixed().test("fileSize", "Image is too large. Max 300KB.",
        (value) => {
                if (!value) return true;
                if (value instanceof File) {
                    return value.size <= IMAGE_SIZE;
                }
                if (value?.path || value?.url) return true;
                return false;
            })
        .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        }).required("Required"),
    // blog_image: Yup.mixed().test("fileSize", "Image size is too large.", (value) => {if(value === null) return true; return (value => value.size <= IMAGE_SIZE)}).test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG.", (value) => {if(value === null) return true; return (value => SUPPORTED_FORMATS_IMAGE.includes(value.type))}).required("Required"),
})

export const validationCommentSchema = Yup.object({
    commenterName : Yup.string().min(2, "Name must have at least 2 letters").max(25, "Name must have at most 25 letters").required("Required"),
    commentEmail : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
    commentText: Yup.string().max(200, "Please keep your comment under 200 characters").required("Required"),
})

export const validationReplySchema = Yup.object({
    replyBy : Yup.string().min(2, "Name must have at least 2 letters").max(25, "Name must have at most 25 letters").required("Required"),
    replierEmail : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
    replyText: Yup.string().max(200, "Please keep your reply under 200 characters").required("Required"),
})

export const validationAdminReviewSchema = Yup.object({
    reviewBy : Yup.string().min(2, "Name must have at least 2 letters").required("Required"),
    reviewText: Yup.string().required("Required"),
    profileImage: Yup.mixed().test("fileSize", "Profile Image is too large. Max 300KB.",
        (value) => {
                if (!value) return true;
                if (value instanceof File) {
                    return value.size <= IMAGE_SIZE;
                }
                if (value?.path || value?.url) return true;
                return false;
            })
        .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        }).required("Required"),
    // profileImage: Yup.mixed().required("Required").test("fileSize", "File size is too large. Max 300KB.",(value) => {if(value === null) return true; return (value => value && value.size <= IMAGE_SIZE)}).test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG.", value => value && SUPPORTED_FORMATS_IMAGE.includes(value.type)),
})

export const validationAdminPortSchema = Yup.object({
    service : Yup.array().min(1).of(Yup.string().required()).required('Required'),
    title : Yup.string().min(2, "Title must have at least 2 letters").max(30, "Title must have at most 30 letters").required("Required"),
    url: Yup.string(),
    summary : Yup.string().min(2, "Summary must have at least 2 letters").max(180, "Summary must have at most 180 letters").required("Required"),
    description : Yup.string().required("Required"),
    logo: Yup.mixed().test("fileSize", "Logo image is too large. Max 300KB.",
        (value) => {
                if (!value) return true;
                if (value instanceof File) {
                    return value.size <= IMAGE_SIZE;
                }
                if (value?.path || value?.url) return true;

                return false;
            })
        .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        }),
    singleImage: Yup.mixed().test("fileSize", "Image for single image section is too large. Max 300KB.",
        (value) => {
                if (!value) return true;
                if (value instanceof File) {
                    return value.size <= IMAGE_SIZE;
                }
                if (value?.path || value?.url) return true;
                return false;
            })
        .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        }),
    multipleImages: Yup.array().of(singleImg).min(0, "At least one image is required").max(5, "Maximum of 5 images allowed in multiple images section"),

    // singleImage: Yup.mixed().required("Required").test("fileSize", "File size is too large. Max 300KB.",(value) => {if(value === null) return true; return (value => value && value.size <= IMAGE_SIZE)}).test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG.", (value) => {if(value === null) return true; return (value => SUPPORTED_FORMATS_IMAGE.includes(value.type))}),
    // multipleImages: Yup.array().of(singleImg).min(1, "At least one image is required").max(5, "Maximum of 5 images allowed").required("Required"),
})

export const validationAdminPortServSchema = Yup.object({
    key: Yup.string().min(2, "Key must have at least 2 letters").max(15, "Key must have at most 15 letters").required("Required"),
    label: Yup.string().min(2, "Label must have at least 2 letters").max(15, "Label must have at most 15 letters").required("Required"),
})

// export const multipleImagesSchema = Yup.object().shape({
//     multipleImages: Yup.array()
//     .of(singleImage)
//     .min(1, "At least one image is required")
//     .max(5, "Maximum of 5 images allowed")
//     .required("Images are required"),
// });

export const validationAdminMemSchema = Yup.object({
    name: Yup.string().min(2, "Name must have at least 2 letters").required("Required"),
    designation : Yup.string().min(2, "Designation must have at least 2 letters").required("Required"),
    profileImage: Yup.mixed().test("fileSize", "Image is too large. Max 300KB.",
        (value) => {
                if (!value) return true;
                if (value instanceof File) {
                    return value.size <= IMAGE_SIZE;
                }
                if (value?.path || value?.url) return true;

                return false;
            })
        .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        }).required("Required"),
    // profileImage: Yup.mixed().required("Required").test("fileSize", "File size is too large. Max 300KB.",(value) => {if(value === null) return true; return (value => value && value.size <= IMAGE_SIZE)}).test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG.", (value) => {if(value === null) return true; return (value => SUPPORTED_FORMATS_IMAGE.includes(value.type))}),
})

export const validationAdminCSSchema = Yup.object({
    title : Yup.string().min(2, "Title must have at least 2 letters").max(57, "Title must have at most 57 letters").required("Required"),
    summary : Yup.string().min(5, "Summary must have at least 5 letters").max(180, "Summary must have at most 180 letters").required("Required"),
    description : Yup.string().required("Required"),
    csImage: Yup.mixed().test("fileSize", "Image is too large. Max 300KB.",
        (value) => {
                if (!value) return true;
                if (value instanceof File) {
                    return value.size <= IMAGE_SIZE;
                }
                if (value?.path || value?.url) return true;

                return false;
            })
        .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        }).required("Required"),
    // csImage: Yup.mixed().required("Required").test("fileSize", "File size is too large. Max 300KB.",(value) => {if(value === null) return true; return (value => value && value.size <= IMAGE_SIZE)}).test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG.", (value) => {if(value === null) return true; return (value => SUPPORTED_FORMATS_IMAGE.includes(value.type))}),
})

export const validationAdminEventSchema = Yup.object({
    category : Yup.string().required('Required'),
    // category : Yup.array().min(1).of(Yup.string().required()).required('Required'),
    // name: Yup.string().required("Required"),
    title : Yup.string().min(2, "Title must have at least 2 letters").max(57, "Title must have at most 57 letters").required("Required"),
    description : Yup.string().required("Required"),

    singleImage: Yup.mixed().test("fileSize", "Image for single image section is too large. Max 300KB.",
        (value) => {
            // if(!value) return true;
            // return (value.size <= IMAGE_SIZE)})
            // if(value === null) return true;
            // return (value => value && value.size <= IMAGE_SIZE)
                if (!value) return true;

                // Case: File object (from input)
                if (value instanceof File) {
                    return value.size <= IMAGE_SIZE;
                }

                // Case: Preloaded object (from DB) → skip size check
                if (value?.path || value?.url) return true;

                return false;
            })
        .test("fileFormat", "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.", (value) => {
            // if(value === null) return true;
            // if(!value) return true;
            // return (value => SUPPORTED_FORMATS_IMAGE.includes(value.type))
            if (!value) return true;
            if (value instanceof File) {
                return SUPPORTED_FORMATS_IMAGE.includes(value.type);
            }
            if (value?.path || value?.url) return true;
            return false;
        }).required("Required"),

    multipleImages: Yup.array().of(singleImg).min(0, "At least one image is required").max(10, "Maximum of 10 images allowed in multiple images section"),
    video: Yup.mixed().test("fileSize", "Video file is too large. Max 50MB.", (value) => {
        // if(value === null) return true;
        // return (value => value && value.size <= VIDEO_SIZE)
        if (!value) return true;
        // Case: File object (from input)
        if (value instanceof File) {
            return value.size <= VIDEO_SIZE;
        }
        // Case: Preloaded object (from DB) → skip size check
        if (value?.path || value?.url) return true;
        return false;
    })
    // video: Yup.mixed().test("fileSize", "Video file is too large. Max 50MB.", (value) => !value || (value && value.size <= VIDEO_SIZE))
})

export const validationAdminEveCatSchema = Yup.object({
    key: Yup.string().min(2, "Key must have at least 2 letters").max(15, "Key must have at most 15 letters").required("Required"),
    label: Yup.string().min(2, "Label must have at least 2 letters").max(25, "Label must have at most 25 letters").required("Required"),
})

export const validationAdminFunFactSchema = Yup.object({
    label: Yup.string().min(2, "Please Enter a Valid Label").max(15, "Please Enter a Short label").required("Required"),
    count: Yup.number().typeError("Count must be a number").max(99999999, "Please Enter a Short Count").required("Required"),
})

export const validateAdminRegister = Yup.object({
    sKey : Yup.string().required("Required"),
    fname : Yup.string().min(2, "First name must have at least 2 letters").max(30, "First name must have at most 30 letters").required("Required"),
    lname : Yup.string().min(2, "Last name must have at least 2 letters").max(30, "Last name must have at most 30 letters").required("Required"),
    email : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
    password : Yup.string().min(6,'Password must contain atleast 6 characters').max(20, 'Password must be at most 20 characters').minLowercase(1, 'Password must contain at least 1 lower case letter').minUppercase(1, 'Password must contain at least 1 upper case letter').minNumbers(1, 'Password must contain at least 1 number').minSymbols(1, 'Password must contain at least 1 special character').required("Required"),
    confirm_password : Yup.string().oneOf([Yup.ref("password"),null], ("Password must Match")).required("Required")
})

export const validateAdminLogin = Yup.object({
    email : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
    password : Yup.string().required("Required")
})

export const validateAdminForgotPass = Yup.object({
    email : Yup.string().matches(email_reg, "Please Enter a valid Email").required("Required"),
})

export const validateAdminResetPass = Yup.object({
    password : Yup.string().min(6,'Password must contain atleast 6 characters').max(20, 'Password must be at most 20 characters').minLowercase(1, 'Password must contain at least 1 lower case letter').minUppercase(1, 'Password must contain at least 1 upper case letter').minNumbers(1, 'Password must contain at least 1 number').minSymbols(1, 'Password must contain at least 1 special character').required("Required"),
    confirm_password : Yup.string().oneOf([Yup.ref("password"),null], ("Password must Match")).required("Required")
})