module.exports = {
  development: {
    username: 'root',
    password: '21433035Gabriel',
    database: 'insert_coin_db',
    host: '127.0.0.1',
    dialect: 'mysql'
  },
  test: {
    username: 'root',
    password: '21433035Gabriel',
    database: 'insert_coin_db',
    host: '127.0.0.1',
    dialect: 'mysql'
  },
    production: {
    username: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD,
    database: process.env.MYSQLDATABASE,
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    dialect: 'mysql',
    dialectOptions: {
      allowPublicKeyRetrieval: true
    }
  }


};
