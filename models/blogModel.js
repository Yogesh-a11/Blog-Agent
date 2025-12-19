import { Schema, model } from "mongoose";

const blogSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        unique: true
    },
    content: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

const Blog = model('Blog', blogSchema)  

export default Blog