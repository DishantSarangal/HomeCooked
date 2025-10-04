import cart from "../modules/cartmodule.js";
import menu from "../modules/chefmodule.js";

// add item to cart
export const addtocart = async (req, res) => {
  try {
    
    
    const { dishid, quantity , userid } = req.body;

    const dish = await menu.findById(dishid);
    if (!dish) return res.status(404).json({ message: "dish not found" });

    let cartdoc = await cart.findOne({ user: userid });
    if (!cartdoc) {
      cartdoc = new cart({ user: userid, items: [] });
    }

    const itemindex = cartdoc.items.findIndex(
      (item) => item.product.toString() === dishid
    );

    if (itemindex > -1) {
      cartdoc.items[itemindex].quantity += quantity;
    } else {
      cartdoc.items.push({ product: dishid, quantity });
    }

    await cartdoc.save();
    res.status(200).json(cartdoc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get current user's cart
export const getcart = async (req, res) => {
  try {
    const usercart = await cart
      .findOne({ user: req.user._id })
      .populate("items.product", "dish ingredients image about price");

    if (!usercart) return res.json({ items: [], totalprice: 0 });
    res.json(usercart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// remove a dish from cart
export const removefromcart = async (req, res) => {
  try {
    const { dishid } = req.body;
    const usercart = await cart.findOne({ user: req.user._id });

    if (!usercart) return res.status(404).json({ message: "cart not found" });

    usercart.items = usercart.items.filter(
      (item) => item.product.toString() !== dishid
    );

    await usercart.save();
    res.json(usercart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// clear the cart
export const clearcart = async (req, res) => {
  try {
    const usercart = await cart.findOne({ user: req.user._id });
    if (!usercart) return res.status(404).json({ message: "cart not found" });

    usercart.items = [];
    await usercart.save();
    res.json({ message: "cart cleared successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
