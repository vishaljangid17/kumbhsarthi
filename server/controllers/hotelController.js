
const Hotel = require("../models/Hotel");

exports.getHotels = async (req, res, next) => {
  try {
    const { area, type } = req.query;
    const filter = {};

    if (area) filter.area = new RegExp(String(area).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (type) filter.type = type;

    const hotels = await Hotel.find(filter).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: hotels.length,
      data: hotels,
    });
  } catch (error) {
    next(error);
  }
};

exports.createHotel = async (req, res, next) => {
  try {
    const hotel = await Hotel.create({ ...req.body, isVerified: false });

    res.status(201).json({
      success: true,
      message: "Hotel added successfully.",
      data: hotel,
    });
  } catch (error) {
    next(error);
  }
};
