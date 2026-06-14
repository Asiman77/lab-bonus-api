import { users } from '../../data/users'

export async function GET() {
  return Response.json(users)
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, imageUrl, description } = body || {}

    if (!name || !imageUrl || !description) {
      return Response.json({ message: 'Missing name, imageUrl or description' }, { status: 400 })
    }

    const id = (globalThis.crypto && globalThis.crypto.randomUUID)
      ? globalThis.crypto.randomUUID()
      : String(Date.now())

    const user = { id, name, imageUrl, description }
    users.push(user)

    return Response.json(user, { status: 201 })
  } catch (err) {
    return Response.json({ message: 'Invalid JSON' }, { status: 400 })
  }
}
