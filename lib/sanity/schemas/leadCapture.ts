import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'leadCapture',
  title: 'Lead Captures',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
    defineField({ name: 'city', title: 'City / Location', type: 'string' }),
    defineField({
      name: 'emailVerified',
      title: 'Email Verified (OTP)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'source',
      title: 'Lead Source',
      type: 'string',
      options: {
        list: ['Site Gate', 'Fit Finder', 'GIFT City Enquiry', 'Contact'].map((value) => ({
          title: value,
          value,
        })),
      },
    }),
    // Fit Finder
    defineField({ name: 'fitObjective', title: 'Fit Finder — Objective', type: 'string' }),
    defineField({ name: 'fitHorizon', title: 'Fit Finder — Horizon', type: 'string' }),
    defineField({ name: 'fitShortlist', title: 'Fit Finder — Shortlist', type: 'string' }),
    // GIFT City enquiry
    defineField({ name: 'giftProduct', title: 'GIFT Product Enquired', type: 'string' }),
    defineField({ name: 'giftDirection', title: 'GIFT Direction', type: 'string' }),
    // Contact form
    defineField({ name: 'country', title: 'Country of Residence', type: 'string' }),
    defineField({ name: 'amountBand', title: 'Investment Amount Band', type: 'string' }),
    defineField({ name: 'interest', title: 'Interest Area', type: 'string' }),
    defineField({ name: 'message', title: 'Message', type: 'text', rows: 4 }),
    defineField({
      name: 'createdAt',
      title: 'Captured At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      readOnly: true,
    }),
  ],
  orderings: [
    { title: 'Newest First', name: 'newest', by: [{ field: 'createdAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'email', subtitle: 'source' },
  },
})
