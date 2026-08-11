const mongoose = require("mongoose");

const perspectiveSchema = new mongoose.Schema(
    {
        session: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Session",
            required: true
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true
        },

        situation: {
            type: String,
            required: true,
            trim: true
        },

        thoughts: {
            type: String,
            required: true,
            trim: true
        },

        feelings: {
            type: String,
            required: true,
            trim: true
        },

        expectations: {
            type: String,
            required: true,
            trim: true
        },

        concerns: {
            type: String,
            trim: true
        },

        aiAnalysis: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Perspective", perspectiveSchema);