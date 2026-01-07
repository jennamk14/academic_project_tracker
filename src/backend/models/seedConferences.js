import { getDatabase } from './database.js';
import { Conference } from './Conference.js';

const defaultConferences = [
  // Machine Learning
  {
    name: 'Neural Information Processing Systems',
    url: 'https://neurips.cc/Conferences/2026/',
    paperDeadline: '2026-05-15T23:59:00-12:00',
    location: 'Sydney, Australia'
  },
  {
    name: 'International Conference on Machine Learning',
    url: 'https://icml.cc/Conferences/2026/',
    abstractDeadline: '2026-01-23T23:59:00-12:00',
    paperDeadline: '2026-01-28T23:59:00-12:00',
    location: 'Seoul, South Korea'
  },
  {
    name: 'International Conference on Learning Representations',
    url: 'https://iclr.cc/Conferences/2026/',
    abstractDeadline: '2025-09-19T23:59:00-12:00',
    paperDeadline: '2025-09-24T23:59:00-12:00',
    location: 'Rio de Janeiro, Brazil'
  },
  // Computer Vision
  {
    name: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition',
    url: 'https://cvpr.thecvf.com/Conferences/2026',
    paperDeadline: '2025-11-13T23:59:00-12:00',
    location: 'Denver, CO'
  },
  {
    name: 'European Conference on Computer Vision',
    url: 'https://eccv.ecva.net/',
    paperDeadline: '2026-03-06T23:59:00-12:00',
    location: 'Malmö, Sweden'
  },
  // Robotics
  {
    name: 'IEEE International Conference on Robotics and Automation',
    url: 'https://2026.ieee-icra.org/',
    paperDeadline: '2025-09-15T23:59:00-08:00',
    location: 'Vienna, Austria'
  },
  {
    name: 'Robotics: Science and Systems',
    url: 'https://roboticsconference.org/',
    location: 'Sydney, Australia'
  },
  {
    name: 'IEEE/RSJ International Conference on Intelligent Robots and Systems',
    url: 'https://2026.ieee-iros.org/',
    location: 'Pittsburgh, PA'
  },
  {
    name: 'Conference on Robot Learning',
    url: 'https://www.corl.org/',
    location: 'Austin, TX'
  },
  {
    name: 'International Conference on Unmanned Aircraft Systems',
    url: 'https://icuas.com/',
    location: 'Corfu, Greece'
  },
  // Systems / Edge Computing
  {
    name: 'International Conference on Embedded AI and Sensing Systems',
    url: 'https://sensys.acm.org/2026/',
    paperDeadline: '2025-07-01T23:59:00-12:00',
    location: 'TBA'
  },
  {
    name: 'USENIX Symposium on Networked Systems Design and Implementation',
    url: 'https://www.usenix.org/conference/nsdi26/',
    abstractDeadline: '2025-09-11T23:59:00-08:00',
    paperDeadline: '2025-09-18T23:59:00-08:00',
    location: 'Renton, WA'
  },
  {
    name: 'USENIX Symposium on Operating Systems Design and Implementation',
    url: 'https://www.usenix.org/conference/osdi26/',
    abstractDeadline: '2025-12-04T23:59:00-05:00',
    paperDeadline: '2025-12-11T23:59:00-05:00',
    location: 'Seattle, WA'
  },
  {
    name: 'European Conference on Computer Systems',
    url: 'https://www.eurosys.org/',
    paperDeadline: '2025-10-22T23:59:00-12:00',
    location: 'Rotterdam, Netherlands'
  },
  {
    name: 'Conference on Machine Learning and Systems',
    url: 'https://mlsys.org/',
    location: 'Bellevue, WA'
  },
  {
    name: 'International Conference for High Performance Computing',
    url: 'https://sc26.supercomputing.org/',
    abstractDeadline: '2026-04-01T23:59:00-12:00',
    paperDeadline: '2026-04-08T23:59:00-12:00',
    location: 'Chicago, IL'
  },
  {
    name: 'ACM/IEEE Symposium on Edge Computing',
    url: 'https://acm-ieee-sec.org/',
    location: 'TBA'
  },
  {
    name: 'IEEE International Conference on Autonomic Computing and Self-Organizing Systems',
    url: 'https://2026.acsos.org/',
    location: 'Cesena, Italy'
  },
  // Ubiquitous/Mobile
  {
    name: 'Proc. ACM on Interactive, Mobile, Wearable and Ubiquitous Tech',
    url: 'https://dl.acm.org/journal/imwut',
    paperDeadline: '2026-02-01T23:59:00-12:00',
    location: 'TBA'
  }
];

export async function seedConferences() {
  const db = getDatabase();

  if (!db) {
    console.error('Database not initialized');
    return;
  }

  try {
    // Check if conferences already exist
    const existingConferences = await Conference.getAll();

    if (existingConferences.length > 0) {
      console.log('✓ Conferences already exist, skipping seed');
      return;
    }

    // Create default conferences
    console.log('Creating default conferences...');
    for (const conf of defaultConferences) {
      await Conference.create(conf);
      console.log(`  ✓ Created conference: ${conf.name}`);
    }

    console.log('✓ Default conferences created successfully');
  } catch (error) {
    console.error('Error seeding conferences:', error);
  }
}
