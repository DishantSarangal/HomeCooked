import chefmenu from "../modules/chefmodule.js";

//  Create a menu item (with image upload)
export const createmenu = async (req, res) => {
    try {
        const { dish, ingredients, about , price} = req.body;

        if (!dish || !ingredients || !about ||! price) {
            return res.json({ success: false, message: 'All fields are required!' });
        }

        const existingDish = await chefmenu.findOne({ dish });
        if (existingDish) {
            return res.json({ success: false, message: 'Dish already exists!' });
        }

        if (!req.file) {
            return res.json({ success: false, message: 'Image is required!' });
        }

        const newmenu = new chefmenu({
            dish,
            ingredients,
            about,
            price,
            image: `/uploads/${req.file.filename}`
        });

        await newmenu.save();
        return res.json({
            success: true,
            message: 'Dish successfully added to menu!',
            menu: newmenu
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

//  Get all items
export const getitems = async (req, res) => {
    try {
        const menu = await chefmenu.find();
        return res.json({ success: true, menu });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

// Get single dish by ID
export const getitemById = async (req, res) => {
    try {
        const menu = await chefmenu.findById(req.params.id);
        if (!menu) {
            return res.json({ success: false, message: 'Dish not found' });
        }
        return res.json({ success: true, menu });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

//  Update a dish (with optional image update)
export const updatedish = async (req, res) => {
    try {
        const { dish, ingredients, about } = req.body;

        const updateData = {};
        if (dish) updateData.dish = dish;
        if (ingredients) updateData.ingredients = ingredients;
        if (about) updateData.about = about;

        // If new image is uploaded, update image field
        if (req.file) {
            updateData.image = `/uploads/${req.file.filename}`;
        }

        const updatedMenu = await chefmenu.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!updatedMenu) {
            return res.json({ success: false, message: 'Dish not found' });
        }

        return res.json({
            success: true,
            message: 'Dish updated successfully!',
            menu: updatedMenu
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

//Delete a dish
export const deletedish = async (req, res) => {
    try {
        const dish = await chefmenu.findByIdAndDelete(req.params.id);
        if (!dish) {
            return res.json({ success: false, message: 'Dish not found' });
        }
        return res.json({ success: true, message: 'Dish deleted successfully', dish });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};
