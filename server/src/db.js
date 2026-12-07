import Database from 'better-sqlite3'

// crea (o abre) el archivo de la base de datos
const db = new Database(process.env.DB_PATH || 'life-os.db')
db.pragma('journal_mode = WAL')

export default db