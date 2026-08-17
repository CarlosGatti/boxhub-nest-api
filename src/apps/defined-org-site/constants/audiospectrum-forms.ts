export const CONTACT_FORM_KEY = 'contact';
export const PRODUCTION_EVENT_FORM_KEY = 'production_event';

export const CONTACT_FORM_SCHEMA = {
  fields: [
    { name: 'name', type: 'string', required: true, label: 'Full name' },
    { name: 'email', type: 'email', required: true, label: 'Email' },
    { name: 'phone', type: 'string', required: false, label: 'Phone' },
    { name: 'subject', type: 'string', required: false, label: 'Subject' },
    { name: 'message', type: 'text', required: true, label: 'Message' },
  ],
};

export const PRODUCTION_EVENT_FORM_SCHEMA = {
  fields: [
    { name: 'name', type: 'string', required: true, label: 'Name' },
    { name: 'email', type: 'email', required: true, label: 'Email' },
    { name: 'phone', type: 'string', required: true, label: 'Phone' },
    { name: 'company', type: 'string', required: false, label: 'Company' },
    { name: 'event_name', type: 'string', required: false, label: 'Event name' },
    {
      name: 'event_type',
      type: 'string',
      required: false,
      label: 'Event type',
      options: [
        'Concert / Live Music',
        'Corporate / Conference',
        'University / Commencement',
        'Graduation Ceremony',
        'Campus / Student Event',
        'Broadcast / Livestream',
        'Festival',
        'Private / Social',
        'House of Worship',
        'Other',
      ],
    },
    { name: 'start_date', type: 'date', required: true, label: 'Start date' },
    { name: 'end_date', type: 'date', required: true, label: 'End date' },
    { name: 'location', type: 'string', required: true, label: 'Location' },
    {
      name: 'attendance',
      type: 'string',
      required: false,
      label: 'Estimated attendance',
    },
    {
      name: 'setting',
      type: 'string',
      required: false,
      label: 'Setting',
      options: ['Indoor', 'Outdoor', 'Indoor & outdoor'],
    },
    {
      name: 'services',
      type: 'string[]',
      required: false,
      label: 'Services',
      options: [
        'Audio',
        'Lighting',
        'Video',
        'Staging',
        'Rigging',
        'SFX',
        'Backline',
        'Other',
      ],
    },
    {
      name: 'services_other',
      type: 'string',
      required: false,
      label: 'Other services',
    },
    {
      name: 'budget',
      type: 'string',
      required: false,
      label: 'Budget',
      options: [
        'Under $10,000',
        '$10,000 – $25,000',
        '$25,000 – $100,000',
        '$100,000 – $250,000',
        '$250,000+',
      ],
    },
    { name: 'comments', type: 'text', required: true, label: 'Comments' },
  ],
};

export const AUDIOSPECTRUM_NOTIFICATION_EMAIL = 'info@audiospectrum.com';
