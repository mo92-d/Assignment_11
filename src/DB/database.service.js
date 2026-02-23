// import { populate } from "dotenv";

export const findOne = async ({
    model,
    select = '',
    filter = {},
    option = {}
} = {}) => {
    const doc = model.findOne(filter)
    if (select?.length) {
        doc.select(select);
    }
    if (option.populate) {
        doc.populate(populate);
    }
    if (option.lean) {
        doc.lean()
    }
    return await doc.exec()
}
export const updateOne = async ({
    model,
    filter = {},
    update = {},
    options = {}
} = {}) => {

    const defaultOptions = {
        new: true,
        runValidators: true
    };

    const doc = model.findOneAndUpdate(
        filter,
        update,
        { ...defaultOptions, ...options }
    );

    return await doc.exec();
};

export const findById = async ({
    model,
    select,
    option,
    id,
} = {}) => {
    const doc = model.findById(id).select(select|| "")
    if (option?.populate) {
        doc.populate(populate);
    }
    if (option?.lean) {
        doc.lean()
    }
    return await doc.exec()
}

export const create = async ({ model, data, options = { validateBeforeSave: true } } = {}) => {
    return await model.create(data, options)
}
export const createOne = async ({ model, data, options = { validateBeforeSave: true } } = {}) => {
    const [doc] = await create({ model, data, options }) || []
    return doc
}