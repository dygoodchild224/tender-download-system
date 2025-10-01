// src/services/tenderService.js
import { API_BASE_URL } from '@/utils/constants'

// Check if we're in development mode and should use mock data
const USE_MOCK_DATA = import.meta.env.DEV || !API_BASE_URL

/**
 * Fetch all tenders from the API
 */
export async function fetchTenders() {
  // Use mock data directly in development
  if (USE_MOCK_DATA) {
    console.log('Using mock tender data (development mode)')
    return getMockTenders()
  }

  try {
    const response = await fetch(`${API_BASE_URL}/tenders`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()

  } catch (error) {
    console.error('Error fetching tenders:', error)
    console.log('Falling back to mock data')
    return getMockTenders()
  }
}

/**
 * Fetch a single tender by ID
 */
export async function fetchTenderById(id) {
  // Use mock data directly in development
  if (USE_MOCK_DATA) {
    console.log(`Using mock tender data for ID ${id} (development mode)`)
    return getMockTenderById(id)
  }

  try {
    const response = await fetch(`${API_BASE_URL}/tenders/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()

  } catch (error) {
    console.error(`Error fetching tender ${id}:`, error)
    console.log('Falling back to mock data')
    return getMockTenderById(id)
  }
}

// Mock data helper functions
function getMockTenders() {
  return [
    {
      id: 1,
      title: 'Road Construction Project',
      description: 'Construction of 10km road in district A with modern infrastructure',
      deadline: '2025-12-31',
      budget: 5000000,
      status: 'open',
      category: 'Construction',
      publishedDate: '2025-09-01',
      organization: 'Ministry of Works',
      location: 'Abuja, Nigeria',
      documents: [
        {
          id: 1,
          name: 'Tender_Document.pdf',
          url: '/documents/road-construction-tender.pdf',
          size: '2.5 MB',
          type: 'application/pdf'
        },
        {
          id: 2,
          name: 'Technical_Specifications.pdf',
          url: '/documents/road-construction-specs.pdf',
          size: '1.8 MB',
          type: 'application/pdf'
        },
        {
          id: 3,
          name: 'Bill_of_Quantities.xlsx',
          url: '/documents/road-construction-boq.xlsx',
          size: '856 KB',
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
      ]
    },
    {
      id: 2,
      title: 'IT Infrastructure Upgrade',
      description: 'Upgrade of government IT systems including servers and networking',
      deadline: '2025-11-15',
      budget: 2500000,
      status: 'open',
      category: 'IT',
      publishedDate: '2025-09-15',
      organization: 'Ministry of Communication',
      location: 'Lagos, Nigeria',
      documents: [
        {
          id: 4,
          name: 'IT_Tender_Brief.pdf',
          url: '/documents/it-infrastructure-brief.pdf',
          size: '1.2 MB',
          type: 'application/pdf'
        },
        {
          id: 5,
          name: 'Equipment_Specifications.pdf',
          url: '/documents/it-infrastructure-equipment.pdf',
          size: '3.1 MB',
          type: 'application/pdf'
        },
        {
          id: 6,
          name: 'Requirements_Checklist.pdf',
          url: '/documents/it-infrastructure-checklist.pdf',
          size: '645 KB',
          type: 'application/pdf'
        }
      ]
    },
    {
      id: 3,
      title: 'Healthcare Equipment Supply',
      description: 'Supply of medical equipment for hospitals',
      deadline: '2025-10-30',
      budget: 1500000,
      status: 'closed',
      category: 'Healthcare',
      publishedDate: '2025-08-01',
      organization: 'Ministry of Health',
      location: 'Port Harcourt, Nigeria',
      documents: [
        {
          id: 7,
          name: 'Medical_Equipment_List.pdf',
          url: '/documents/hospital-equipment-list.pdf',
          size: '2.1 MB',
          type: 'application/pdf'
        },
        {
          id: 8,
          name: 'Quality_Standards.pdf',
          url: '/documents/hospital-equipment-standards.pdf',
          size: '1.5 MB',
          type: 'application/pdf'
        },
        {
          id: 9,
          name: 'Delivery_Schedule.xlsx',
          url: '/documents/hospital-equipment-schedule.xlsx',
          size: '423 KB',
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
      ]
    },
    {
      id: 4,
      title: 'School Furniture Supply',
      description: 'Supply of desks and chairs for public schools',
      deadline: '2025-11-30',
      budget: 800000,
      status: 'open',
      category: 'Education',
      publishedDate: '2025-09-20',
      organization: 'Ministry of Education',
      location: 'Kano, Nigeria',
      documents: [
        {
          id: 10,
          name: 'Furniture_Specifications.pdf',
          url: '/documents/school-furniture-specs.pdf',
          size: '1.4 MB',
          type: 'application/pdf'
        },
        {
          id: 11,
          name: 'Quantity_Requirements.pdf',
          url: '/documents/school-furniture-quantities.pdf',
          size: '890 KB',
          type: 'application/pdf'
        },
        {
          id: 12,
          name: 'Quality_Assurance_Guide.pdf',
          url: '/documents/school-furniture-qa.pdf',
          size: '1.1 MB',
          type: 'application/pdf'
        }
      ]
    }
  ]
}

function getMockTenderById(id) {
  const allTenders = [
    {
      id: 1,
      title: 'Road Construction Project',
      description: 'Construction of 10km road in district A with modern infrastructure',
      deadline: '2025-12-31',
      budget: 5000000,
      status: 'open',
      category: 'Construction',
      publishedDate: '2025-09-01',
      organization: 'Ministry of Works',
      location: 'Abuja, Nigeria',
      requirements: [
        'Valid company registration certificate',
        'Previous construction experience (minimum 5 years)',
        'Tax clearance certificate',
        'Technical proposal with timeline',
        'Financial proposal'
      ],
      documents: [
        {
          id: 1,
          name: 'Tender_Document.pdf',
          url: '/documents/road-construction-tender.pdf',
          size: '2.5 MB',
          type: 'application/pdf'
        },
        {
          id: 2,
          name: 'Technical_Specifications.pdf',
          url: '/documents/road-construction-specs.pdf',
          size: '1.8 MB',
          type: 'application/pdf'
        },
        {
          id: 3,
          name: 'Bill_of_Quantities.xlsx',
          url: '/documents/road-construction-boq.xlsx',
          size: '856 KB',
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
      ],
      contactPerson: 'Engr. John Doe',
      contactEmail: 'john.doe@works.gov.ng',
      contactPhone: '+234 803 123 4567'
    },
    {
      id: 2,
      title: 'IT Infrastructure Upgrade',
      description: 'Upgrade of government IT systems including servers, networking equipment, and software',
      deadline: '2025-11-15',
      budget: 2500000,
      status: 'open',
      category: 'IT',
      publishedDate: '2025-09-15',
      organization: 'Ministry of Communication',
      location: 'Lagos, Nigeria',
      requirements: [
        'Certified IT company with ISO certification',
        'Minimum 3 years experience in enterprise IT',
        'Technical staff certifications (CCNA, MCSE, etc)',
        'Project implementation plan',
        'After-sales support plan'
      ],
      documents: [
        {
          id: 4,
          name: 'IT_Tender_Brief.pdf',
          url: '/documents/it-infrastructure-brief.pdf',
          size: '1.2 MB',
          type: 'application/pdf'
        },
        {
          id: 5,
          name: 'Equipment_Specifications.pdf',
          url: '/documents/it-infrastructure-equipment.pdf',
          size: '3.1 MB',
          type: 'application/pdf'
        },
        {
          id: 6,
          name: 'Requirements_Checklist.pdf',
          url: '/documents/it-infrastructure-checklist.pdf',
          size: '645 KB',
          type: 'application/pdf'
        }
      ],
      contactPerson: 'Dr. Jane Smith',
      contactEmail: 'jane.smith@communication.gov.ng',
      contactPhone: '+234 805 987 6543'
    },
    {
      id: 3,
      title: 'Healthcare Equipment Supply',
      description: 'Supply of medical equipment for hospitals',
      deadline: '2025-10-30',
      budget: 1500000,
      status: 'closed',
      category: 'Healthcare',
      publishedDate: '2025-08-01',
      organization: 'Ministry of Health',
      location: 'Port Harcourt, Nigeria',
      requirements: [
        'Medical equipment supplier certification',
        'WHO approved equipment standards',
        'Warranty and maintenance agreement',
        'Installation and training services',
        'Compliance certificates'
      ],
      documents: [
        {
          id: 7,
          name: 'Medical_Equipment_List.pdf',
          url: '/documents/hospital-equipment-list.pdf',
          size: '2.1 MB',
          type: 'application/pdf'
        },
        {
          id: 8,
          name: 'Quality_Standards.pdf',
          url: '/documents/hospital-equipment-standards.pdf',
          size: '1.5 MB',
          type: 'application/pdf'
        },
        {
          id: 9,
          name: 'Delivery_Schedule.xlsx',
          url: '/documents/hospital-equipment-schedule.xlsx',
          size: '423 KB',
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
      ],
      contactPerson: 'Dr. Amaka Okafor',
      contactEmail: 'amaka.okafor@health.gov.ng',
      contactPhone: '+234 806 234 5678'
    },
    {
      id: 4,
      title: 'School Furniture Supply',
      description: 'Supply of desks and chairs for public schools',
      deadline: '2025-11-30',
      budget: 800000,
      status: 'open',
      category: 'Education',
      publishedDate: '2025-09-20',
      organization: 'Ministry of Education',
      location: 'Kano, Nigeria',
      requirements: [
        'Furniture manufacturing experience',
        'Quality assurance certification',
        'Sample submission for approval',
        'Delivery and installation capability',
        'One year warranty'
      ],
      documents: [
        {
          id: 10,
          name: 'Furniture_Specifications.pdf',
          url: '/documents/school-furniture-specs.pdf',
          size: '1.4 MB',
          type: 'application/pdf'
        },
        {
          id: 11,
          name: 'Quantity_Requirements.pdf',
          url: '/documents/school-furniture-quantities.pdf',
          size: '890 KB',
          type: 'application/pdf'
        },
        {
          id: 12,
          name: 'Quality_Assurance_Guide.pdf',
          url: '/documents/school-furniture-qa.pdf',
          size: '1.1 MB',
          type: 'application/pdf'
        }
      ],
      contactPerson: 'Mal. Ibrahim Yusuf',
      contactEmail: 'ibrahim.yusuf@education.gov.ng',
      contactPhone: '+234 807 345 6789'
    }
  ]

  const tender = allTenders.find(t => t.id === parseInt(id))
  if (!tender) {
    throw new Error('Tender not found')
  }
  return tender
}

// Keep the other functions unchanged
export async function submitTenderApplication(tenderId, applicationData) {
  try {
    const response = await fetch(`${API_BASE_URL}/tenders/${tenderId}/apply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(applicationData)
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error submitting application:', error)
    throw error
  }
}

export async function downloadTenderDocument(tenderId, documentId) {
  try {
    const response = await fetch(`${API_BASE_URL}/tenders/${tenderId}/documents/${documentId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const blob = await response.blob()
    return blob
  } catch (error) {
    console.error('Error downloading document:', error)
    throw error
  }
}

export async function searchTenders(filters = {}) {
  try {
    const queryParams = new URLSearchParams(filters).toString()
    const response = await fetch(`${API_BASE_URL}/tenders/search?${queryParams}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error searching tenders:', error)
    throw error
  }
}
