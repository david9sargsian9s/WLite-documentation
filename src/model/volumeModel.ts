import { Schema, model } from 'mongoose';

interface IVolume {
    volumeId : String;
    title : string;
    shortTitle : string;
    content : string;
    order : number;
}

const volumeSchema = new Schema({
    volumeId : {
        type : String,
        required : true,
        unique : true
    },
    title : {
        type : String,
        required : true
    },
    shortTitle : {
        type : String,
        required : true
    },
    content : {
        type : String,
        required : true
    },
    order : {
        type : Number,
        required : true
    },
}, {
    timestamps : true
});

export const volumeModel = model<IVolume>('volume', volumeSchema)