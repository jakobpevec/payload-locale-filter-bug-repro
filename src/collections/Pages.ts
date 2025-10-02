import type {CollectionConfig} from 'payload'
import {AthletesBanner} from "@/blocks/AthletesBanner";

export const Pages: CollectionConfig = {
    slug: 'pages',
    access: {
        read: ({req}) => {
            const {user, locale} = req

            return user?.localeManager.includes(locale as any)
        },
    },
    fields: [
        {
            name: 'blocks',
            type: 'blocks',
            blocks: [
                AthletesBanner
            ]
        }
    ],
}
