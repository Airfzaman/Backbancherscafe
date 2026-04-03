import Address from "../models/Address.js";

// ================= ADD ADDRESS =================
export const addAddress = async (req, res) => {
  try {
    const { address } = req.body;

    // ✅ FIX: get userId from middleware (NOT frontend)
    const userId = req.userId;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User not authenticated",
      });
    }

    if (
      !address ||
      !address.street ||
      !address.city ||
      !address.state ||
      !address.country ||
      !address.latitude ||
      !address.longitude
    ) {
      return res.status(400).json({
        success: false,
        message: "Incomplete address. Latitude and longitude are required.",
      });
    }

    const newAddress = await Address.create({
      ...address,
      userId, // ✅ always correct user
    });

    res.json({
      success: true,
      message: "Address added successfully",
      address: newAddress,
    });

  } catch (error) {
    console.log("Add address error:", error.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// ================= GET ADDRESS =================
export const getAddress = async (req, res) => {
  try {
    // ✅ FIX: use logged-in user
    const userId = req.userId;

    if (!userId) {
      return res.json({
        success: false,
        message: "User not authenticated",
      });
    }

    const addresses = await Address.find({ userId });

    res.json({
      success: true,
      addresses,
    });

  } catch (error) {
    console.log("Get address error:", error.message);
    res.json({
      success: false,
      message: error.message,
    });
  }
};