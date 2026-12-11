
import User from '../models/User.js'
import { Inngest } from 'inngest'

export const inngest = new Inngest({ id: "my-booking-app" })

const getUserData = (data) => {
    const {
        id,
        first_name,
        last_name,
        email_addresses,
        image_url
    } = data

    const email = email_addresses?.find(
        item => item.id === data.primary_email_address_id
    )?.email_address || email_addresses?.[0]?.email_address

    if (!email) {
        throw new Error(`No email found for Clerk user: ${id}`)
    }

    return {
        _id: id,
        email,
        name: `${first_name || ''} ${last_name || ''}`.trim(),
        image: image_url
    }
}

// Create user
const syncUserCreation = inngest.createFunction(
    {
        id: 'sync-user-from-clerk',
        triggers: { event: 'clerk/user.created' }
    },
    async ({ event }) => {
        const userData = getUserData(event.data)

        console.log("EXTRACTED EMAIL:", userData.email)
        console.log("EMAIL TYPE:", typeof userData.email)

        await User.findByIdAndUpdate(
            event.data.id,
            { $set: userData },
            { upsert: true, new: true, runValidators: true }
        )
    }
)

// Delete user
const syncUserDeletion = inngest.createFunction(
    {
        id: 'delete-user-from-clerk',
        triggers: { event: 'clerk/user.deleted' }
    },
    async ({ event }) => {
        await User.findByIdAndDelete(event.data.id)
    }
)

// Update user
const syncUserUpdation = inngest.createFunction(
    {
        id: 'update-user-from-clerk',
        triggers: { event: 'clerk/user.updated' }
    },
    async ({ event }) => {
        const userData = getUserData(event.data)

        await User.findByIdAndUpdate(
            event.data.id,
            { $set: userData },
            { new: true, runValidators: true }
        )
    }
)

export const functions = [
    syncUserCreation,
    syncUserDeletion,
    syncUserUpdation
]
