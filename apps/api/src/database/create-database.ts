
import 'dotenv/config'

import postgres from 'postgres'

const databaseName = 'trainingcenter'

async function createDatabase() {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is missing')
  }

  // Connect to PostgreSQL's default database first
  const adminUrl = new URL(databaseUrl)
  adminUrl.pathname = '/postgres'

  const sql = postgres(adminUrl.toString(), { max: 1 })

  try {
    const [result] = await sql<{ exists: boolean }[]>`
      SELECT EXISTS (
        SELECT 1
        FROM pg_database
        WHERE datname = ${databaseName}
      ) AS exists
    `

    if (result.exists) {
      console.log(`Database "${databaseName}" already exists`)
      return
    }

    // Database names cannot be passed as SQL parameters.
    // This identifier is a fixed constant defined above.
    await sql.unsafe(`CREATE DATABASE "${databaseName}"`)

    console.log(`Database "${databaseName}" created successfully`)
  } finally {
    await sql.end()
  }
}

createDatabase().catch((error) => {
  console.error('Failed to create database:', error)
  process.exit(1)
})
