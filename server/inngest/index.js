import User from '../models/User.js'
import {Inngest} from 'inngest'
export const inngest= new Inngest({id:"my-booking-app"});
//inngest function to save user data to a database
const syncUserCreation=inngest.createFunction(
    {id:'sync-user-from-clerk',
    triggers:{event:'clerk/user.created'}},
    async({event})=>{
        const{id,first_name,last_name,email_addresses,image_url}=event.data

    console.log("EMAIL DEBUG:", JSON.stringify(email_addresses));
    console.log("EXTRACTED EMAIL:", email_addresses[0].email_address);
    console.log("EMAIL TYPE:", typeof email_addresses[0].email_address);

    const userData={
        _id:id,
        email:email_addresses[0].email_address,
        name:first_name+" "+last_name,
        image:image_url
    }
   
    await User.create(userData)
    }
)
//ingest function to delete user
const syncUserDeletion=inngest.createFunction(
    {id:'delete-user-from-clerk',
    triggers:{event:'clerk/user.deleted'}},
    async({event})=>{
        const{id}=event.data
    await User.findByIdAndDelete(id)
    }
)
//inngest function to updata user in database
const syncUserUpdation=inngest.createFunction(
    {id:'update-user-from-clerk',
    triggers:{event:'clerk/user.updated'}},
    async({event})=>{
        const{id,first_name,last_name,email_addresses,image_url}=event.data
    const userData={
        _id:id,
        email:email_addresses[0].email_address,
        name:first_name+" "+last_name,
        image:image_url
    }
    await User.findByIdAndUpdate(id,userData)
    }
)
export const functions=[syncUserCreation,syncUserDeletion,syncUserUpdation];
