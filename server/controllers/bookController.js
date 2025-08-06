const Book = require('../models/Book');
const cloudinary = require('../config/cloudinary');
const nodemailer = require('nodemailer');

// Email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().populate('author', 'name email').sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    console.error('Get books error:', error);
    res.status(500).json({ message: 'Error fetching books' });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('author', 'name email');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    console.error('Get book error:', error);
    res.status(500).json({ message: 'Error fetching book' });
  }
};

const getUserBooks = async (req, res) => {
  try {
    const books = await Book.find({ author: req.user._id }).sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    console.error('Get user books error:', error);
    res.status(500).json({ message: 'Error fetching user books' });
  }
};

const createBook = async (req, res) => {
  try {
    const { title, description, pages } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Book image is required' });
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'bookstore',
      resource_type: 'image',
    });

    // Create book
    const book = new Book({
      title,
      description,
      pages: parseInt(pages),
      image: {
        url: result.secure_url,
        public_id: result.public_id,
      },
      author: req.user._id,
    });

    await book.save();

    // Populate author info
    await book.populate('author', 'name email');

    // Send email notification
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: req.user.email,
        subject: 'Book Published Successfully!',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Congratulations!</h2>
            <p>Your book "<strong>${title}</strong>" has been published successfully!</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <h3 style="margin: 0 0 10px 0;">Book Details:</h3>
              <p><strong>Title:</strong> ${title}</p>
              <p><strong>Description:</strong> ${description}</p>
              <p><strong>Pages:</strong> ${pages}</p>
              <p><strong>Published:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
            <p>Your book is now available for all users to read and review!</p>
            <p>Thank you for using our bookstore platform.</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailError) {
      console.error('Email sending error:', emailError);
    }

    res.status(201).json({
      message: 'Book created successfully',
      book,
    });
  } catch (error) {
    console.error('Create book error:', error);
    res.status(500).json({ message: 'Error creating book' });
  }
};

const updateBook = async (req, res) => {
  try {
    const { title, description, pages } = req.body;
    const bookId = req.params.id;

    // Find book and check ownership
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this book' });
    }

    // Update fields
    book.title = title || book.title;
    book.description = description || book.description;
    book.pages = pages ? parseInt(pages) : book.pages;

    // Handle image update if provided
    if (req.file) {
      // Delete old image from Cloudinary
      await cloudinary.uploader.destroy(book.image.public_id);

      // Upload new image
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'bookstore',
        resource_type: 'image',
      });

      book.image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    await book.save();
    await book.populate('author', 'name email');

    res.json({
      message: 'Book updated successfully',
      book,
    });
  } catch (error) {
    console.error('Update book error:', error);
    res.status(500).json({ message: 'Error updating book' });
  }
};

const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this book' });
    }

    // Delete image from Cloudinary
    await cloudinary.uploader.destroy(book.image.public_id);

    // Delete book
    await Book.findByIdAndDelete(req.params.id);

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Delete book error:', error);
    res.status(500).json({ message: 'Error deleting book' });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  getUserBooks,
  createBook,
  updateBook,
  deleteBook,
};