const Ticket = require('../models/ticket')

exports.getTickets = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 3
    const skip = (page - 1) * limit

    const [tickets, total] = await Promise.all([
      Ticket.find({ userId: req.user.id }).skip(skip).limit(limit),
      Ticket.countDocuments({ userId: req.user.id })
    ])

    res.json({ tickets, total, page, totalPages: Math.ceil(total / limit) })
  } catch (err) {
    next(err)
  }
}

exports.createTicket = async (req, res, next) => {
  if (!req.body.title?.trim())
    return res.status(400).json({ message: 'Title is required' })

  try {
    const ticket = new Ticket({ ...req.body, userId: req.user.id })
    const newTicket = await ticket.save()
    res.status(201).json(newTicket)
  } catch (err) {
    next(err)
  }
}

exports.updateTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { status: req.body.status },
      { new: true }
    )
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' })
    res.json(ticket)
  } catch (err) {
    next(err)
  }
}

exports.deleteTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findOneAndDelete({ _id: req.params.id, userId: req.user.id })
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' })
    res.json({ message: 'Ticket deleted successfully' })
  } catch (err) {
    next(err)
  }
}
