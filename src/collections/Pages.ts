import type {CollectionConfig} from 'payload'
import {AthletesBanner} from "@/blocks/AthletesBanner";

export const Pages: CollectionConfig = {
    slug: 'pages',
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
