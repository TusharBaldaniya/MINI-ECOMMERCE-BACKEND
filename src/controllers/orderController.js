import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import { sendSuccess, sendError } from '../utils/responseHandler.js';

// @desc    Create a new order
// @route   POST /api/orders
// @access  Public
export const createOrder = async (req, res, next) => {
  try {
    const { customerName, email, phone, address, products, paymentMethod = 'Cash on Delivery' } = req.body;

    // 1. Basic validation
    if (!customerName || !email || !phone || !address || !products || !Array.isArray(products) || products.length === 0) {
      return sendError(res, 'Please provide customer name, email, phone, shipping address, and a list of products.', 400);
    }

    const validPaymentMethods = ['Credit Card', 'PayPal', 'Cash on Delivery'];
    if (!validPaymentMethods.includes(paymentMethod)) {
      return sendError(res, `Invalid payment method. Choose from: ${validPaymentMethods.join(', ')}`, 400);
    }

    // 2. Validate products and verify stock levels
    const orderItems = [];
    let totalAmount = 0;

    // Use a transaction or sequential validation to prevent race conditions or inconsistent updates
    for (const item of products) {
      const { productId, quantity } = item;

      if (!productId || !quantity || quantity < 1) {
        return sendError(res, 'Each product item must have a valid productId and quantity greater than 0', 400);
      }

      const dbProduct = await Product.findById(productId);
      if (!dbProduct) {
        return sendError(res, `Product not found with ID: ${productId}`, 404);
      }

      if (dbProduct.stock < quantity) {
        return sendError(res, `Insufficient stock for product "${dbProduct.name}". Available: ${dbProduct.stock}, Requested: ${quantity}`, 400);
      }

      // Calculate total amount
      totalAmount += dbProduct.price * quantity;

      orderItems.push({
        productId: dbProduct._id,
        name: dbProduct.name,
        quantity: quantity,
        price: dbProduct.price
      });
    }

    // 3. Decrement stock levels
    for (const item of products) {
      const { productId, quantity } = item;
      await Product.findByIdAndUpdate(productId, {
        $inc: { stock: -quantity }
      });
    }

    // Determine payment status based on chosen method
    const paymentStatus = paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid';

    // 4. Save order to database
    const order = new Order({
      customerName,
      email,
      phone,
      address,
      products: orderItems,
      totalAmount: Math.round(totalAmount * 100) / 100, // round to 2 decimal places
      status: 'Pending',
      paymentMethod,
      paymentStatus
    });

    const savedOrder = await order.save();

    return sendSuccess(res, 'Order placed successfully', savedOrder, 201);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Public
export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return sendSuccess(res, 'Orders retrieved successfully', orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Public
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return sendError(res, 'Order not found', 404);
    }
    return sendSuccess(res, 'Order retrieved successfully', order);
  } catch (error) {
    next(error);
  }
};
