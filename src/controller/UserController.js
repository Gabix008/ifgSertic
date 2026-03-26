const prisma = require('../prisma')

class UserController {

  async create(req, res) {

    const { name, email } = req.body

    const user = await prisma.user.create({
      data: {
        name,
        email
      }
    })

    return res.json(user)
  }

  async list(req, res) {

    const users = await prisma.user.findMany()

    return res.json(users)
  }

}

module.exports = new UserController()