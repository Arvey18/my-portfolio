import { WorkExperience } from '@/types/work-experience';

// Jobs shown in the Experience section, newest first. The first entry is
// expanded by default.
const workExperience: WorkExperience[] = [
  {
    id: 'user-experience-researchers',
    work_title: 'Web Developer',
    company: 'USER Experience Researchers',
    work_duration: 'April 2021 - Present',
    location: 'Singapore',
    work_type: 'Remote - WFH',
    company_url: {
      label: 'USER',
      link: 'https://www.user.com.sg/',
      type: 'link',
    },
    content: (
      <>
        <>
          - Implement Figma Prototype into the Existing WebApp or for New WebApp
          <br />
          - Implement Figma Prototype using a Micro-Frontend Approach or Not
          <br />
          - Maintain and Enhance Existing Features for Improved User Experience
          <br />
          - Collaborate with the team to Implement Features
          <br />
          - Attend Meetings and Alignments for Feature Implementation
          <br />
          - Fix Bugs Reported by QA
          <br />
          - Document Technical and Functional Details for reference
          <br />- Work with the team using the Agile Scrum Approach
          <br />- Implement Automated testing Using Cypress
        </>
      </>
    ),
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'ReactJS',
      'Git',
      'Azure',
      'Jenkins',
      'Cypress',
      'NextJs',
      'Micro-frontend',
      'Figma',
      'Agile Scrum',
    ],
  },
  {
    id: 'quad-x',
    work_title: 'Frontend Engineer',
    company: 'QuadX',
    work_duration: 'March 2020 - April 2021',
    location: 'Makati, Philippines',
    work_type: 'Remote - WFH',
    company_url: {
      label: 'QuadX',
      link: 'https://www.quadx.xyz/',
      type: 'link',
    },
    content: (
      <>
        - Implement Figma Prototype into the Existing WebApp
        <br />
        - Maintain and Enhance Existing Features for Improved User Experience
        <br />
        - Collaborate with the team to Implement Features
        <br />
        - Attend Meetings and Alignments for Feature Implementation
        <br />
        - Fix Bugs Reported by QA
        <br />- Work with the team using the Agile Scrum Approach
      </>
    ),
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'ReactJS',
      'Git',
      'Azure',
      'Figma',
      'Agile Scrum',
    ],
  },
  {
    id: 'fast-vb',
    work_title: 'Software Developer',
    company: 'Fast Venture Builder',
    work_duration: 'April 2019 - March 2020',
    location: 'Singapore',
    work_type: 'Remote - Philippines Office Based',
    company_url: {
      label: 'Fast VB',
      link: 'https://fastvb.co/',
      type: 'link',
    },
    content: (
      <>
        - Convert inVision Prototype to a Functional POC WebApp
        <br />
        - Collaborate with the team to Implement Features
        <br />
        - Attend Meetings and Alignments for Feature Implementation
        <br />
        - Fix Bugs Reported by QA
        <br />- Work with the team using the Agile Scrum Approach
      </>
    ),
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'ReactJS',
      'Git',
      'Jira',
      'inVision',
      'Agile Scrum',
    ],
  },
  {
    id: 'favorite-medium',
    work_title: 'Web Developer',
    company: 'Favorite Medium',
    work_duration: 'June 2014 - April 2019',
    location: 'Singapore',
    work_type: 'Remote - Philippines Office Based',
    company_url: {
      label: 'Favorite Medium',
      link: 'https://www.favoritemedium.com/',
      type: 'link',
    },
    content: (
      <>
        - Convert PSD to Static Website
        <br />
        - Convert PSD to Custom WordPress Theme
        <br />
        - Convert PSD to Custom Drupal Theme
        <br />
        - Implement Responsive Websites (Mobile to Desktop)
        <br />- Create Proof of Concept (POC) Website / Webapp
      </>
    ),
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'jQuery',
      'Bootstrap',
      'Wordpress',
      'SCSS/SASS',
      'PHP',
      'MySQL',
      'Git',
      'ReactJS',
      'PSD',
    ],
  },
];

export { workExperience };
