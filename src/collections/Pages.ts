import type {CollectionConfig} from 'payload'

export const Pages: CollectionConfig = {
    slug: 'pages',
    folders: {
        browseByFolder: false
    },
    admin: {
        useAsTitle: "title"
    },
    access: {
        read: ({req}) => {
            return true
            // const {user, locale} = req
            //
            // return user?.localeManager.includes(locale as any)
        },
    },
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true,
            localized: true
        },
    ],
}
