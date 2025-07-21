const employers = require('./employers.json')
const user = require('./user.json')

module.exports = {
  employers: employers,
  employersRadios: selectedValue =>
    employers.map(employer => {
      return {
        value: employer.id,
        text: employer.name,
        checked: selectedValue === employer.id.toString(),
      }
    }),
  user: user,
}
