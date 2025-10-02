import type { Block } from 'payload'

export const AthletesBanner: Block = {
  slug: 'athletesBanner',
  admin: {
    group: { sl: 'Bannerji', en: 'Banners' },
  },
    dbName:"athletes_banner",
  labels: {
    singular: {
      sl: 'Athletes Banner',
      en: 'Athletes Banner',
    },
    plural: {
      sl: 'Athletes Banners',
      en: 'Athletes Banners',
    },
  },
  fields: [
    {
      name: 'athletes',
      type: 'array',
      fields: [
        {
          name: 'discipline',
          type: 'text',
          required: true,
        },
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'participations',
          type: 'array',
          fields: [
            {
              name: 'eventName',
              type: 'text',
              required: true,
            },
            {
              name: 'results',
              type: 'array',
              fields: [
                {
                  name: 'result',
                  type: 'radio',
                  options: [
                    { value: 'gold', label: 'Gold' },
                    { value: 'silver', label: 'Silver' },
                    { value: 'bronze', label: 'Bronze' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}