export const DEFAULT_FORM = {
  Department: 'Computer Science',
  University: 'Stanford University',
  Degree_Level: 'BS',
  Country: 'United States',
  City: 'Stanford',
  Semester: '4th',
  Section: 'A',
  No_of_Pending_Courses: 0
}

export const INITIAL_PREDICTION = {
  prediction: 'All Clear',
  confidence: 100.0,
  probabilities: {
    'All Clear': 100.0,
    Fail: 0.0,
    Dropped: 0.0,
    'Not Registered': 0.0,
    Withdraw: 0.0
  },
  insights: {
    status: 'All Clear',
    risk_level: 'Safe (Low Risk)',
    risk_color: 'green',
    badge_icon: 'check-circle',
    title: 'Academic Clearance Approved',
    summary: 'Mahasiswa dalam status akademik prima dan tidak memiliki tanggungan mata kuliah.',
    recommendation:
      'Dapat langsung diproses untuk pendaftaran semester baru, pengajuan yudisium, atau penerbitan sertifikat kelulusan.'
  }
}

export const STATUS_ORDER = ['All Clear', 'Dropped', 'Fail', 'Not Registered', 'Withdraw']

export const STATUS_COLOR_MAP = {
  'All Clear': {
    bg: 'rgba(16, 185, 129, 0.85)',
    solid: '#10b981'
  },
  Dropped: {
    bg: 'rgba(245, 158, 11, 0.85)',
    solid: '#f59e0b'
  },
  Fail: {
    bg: 'rgba(239, 68, 68, 0.85)',
    solid: '#ef4444'
  },
  'Not Registered': {
    bg: 'rgba(59, 130, 246, 0.85)',
    solid: '#3b82f6'
  },
  Withdraw: {
    bg: 'rgba(168, 85, 247, 0.85)',
    solid: '#a855f7'
  }
}

export const DEFAULT_OPTIONS = {
  departments: [
    'Business Administration',
    'Civil Engineering',
    'Computer Science',
    'Data Analytics',
    'Data Science',
    'Economics',
    'Graphic Design',
    'Mathematics',
    'Mechanical Engineering',
    'Psychology',
    'Software Engineering',
    'Statistics'
  ],
  universities: [
    'All India Institute of Medical Sciences (AIIMS)',
    'American University of Sharjah',
    'Australian National University',
    'COMSATS University Islamabad',
    'Georgia Institute of Technology',
    'Harvard University',
    'Heidelberg University',
    'Imperial College London',
    'Indian Institute of Science (IISc)',
    'Indian Institute of Technology (IIT) Bombay',
    'Indian Institute of Technology (IIT) Delhi',
    'Karlsruhe Institute of Technology',
    'Khalifa University',
    'King Abdulaziz University',
    'King Fahd University of Petroleum and Minerals',
    'King Saud University',
    'Lahore University of Management Sciences (LUMS)',
    'Ludwig Maximilian University of Munich',
    'Massachusetts Institute of Technology (MIT)',
    'McGill University',
    'National University of Sciences and Technology (NUST)',
    'RWTH Aachen University',
    'Stanford University',
    'Technical University of Munich',
    'UNSW Sydney',
    'United Arab Emirates University',
    'Universiti Malaya (UM)',
    'Universiti Penyelidikan',
    'Universiti Teknologi Malaysia',
    'University College London (UCL)',
    'University of Alberta',
    'University of British Columbia',
    'University of California, Berkeley',
    'University of Cambridge',
    'University of Delhi',
    'University of Edinburgh',
    'University of Melbourne',
    'University of Oxford',
    'University of Queensland',
    'University of Sydney',
    'University of Toronto',
    'University of Waterloo',
    'University of engineering and Technology (UET) Lahore',
    'University of the Punjab'
  ],
  degree_levels: ['BS', 'MS', 'Master', 'Mphil', 'PhD'],
  countries: [
    'Australia',
    'Canada',
    'Germany',
    'India',
    'Malaysia',
    'Pakistan',
    'Saudi Arabia',
    'United Arab Emirates',
    'United Kingdom',
    'United States'
  ],
  cities: [
    'Aachen',
    'Abu Dhabi',
    'Al Ain',
    'Atlanta',
    'Bangalore',
    'Berkeley',
    'Berlin',
    'Boston',
    'Brisbane',
    'Cambridge',
    'Canberra',
    'Chennai',
    'Dhahran',
    'Dubai',
    'Edinburgh',
    'Edmonton',
    'Faisalabad',
    'Heidelberg',
    'Islamabad',
    'Jeddah',
    'Johor Bahru',
    'Karachi',
    'Karlsruhe',
    'Kolkata',
    'Kuala Lumpur',
    'Lahore',
    'London',
    'Manchester',
    'Melbourne',
    'Montreal',
    'Mumbai',
    'Munich',
    'New Delhi',
    'Oxford',
    'Penang',
    'Perth',
    'Rawalpindi',
    'Riyadh',
    'Sharjah',
    'Stanford',
    'Sydney',
    'Toronto',
    'Vancouver',
    'Waterloo'
  ],
  country_cities: {
    Australia: ['Brisbane', 'Canberra', 'Melbourne', 'Perth', 'Sydney'],
    Canada: ['Edmonton', 'Montreal', 'Toronto', 'Vancouver', 'Waterloo'],
    Germany: ['Aachen', 'Berlin', 'Heidelberg', 'Karlsruhe', 'Munich'],
    India: ['Bangalore', 'Chennai', 'Kolkata', 'Mumbai', 'New Delhi'],
    Malaysia: ['Johor Bahru', 'Kuala Lumpur', 'Penang'],
    Pakistan: ['Faisalabad', 'Islamabad', 'Karachi', 'Lahore', 'Rawalpindi'],
    'Saudi Arabia': ['Dhahran', 'Jeddah', 'Riyadh'],
    'United Arab Emirates': ['Abu Dhabi', 'Al Ain', 'Dubai', 'Sharjah'],
    'United Kingdom': ['Cambridge', 'Edinburgh', 'London', 'Manchester', 'Oxford'],
    'United States': ['Atlanta', 'Berkeley', 'Boston', 'Cambridge', 'Stanford']
  },
  university_country: {
    'All India Institute of Medical Sciences (AIIMS)': 'India',
    'American University of Sharjah': 'United Arab Emirates',
    'Australian National University': 'Australia',
    'COMSATS University Islamabad': 'Pakistan',
    'Georgia Institute of Technology': 'United States',
    'Harvard University': 'United States',
    'Heidelberg University': 'Germany',
    'Imperial College London': 'United Kingdom',
    'Indian Institute of Science (IISc)': 'India',
    'Indian Institute of Technology (IIT) Bombay': 'India',
    'Indian Institute of Technology (IIT) Delhi': 'India',
    'Karlsruhe Institute of Technology': 'Germany',
    'Khalifa University': 'United Arab Emirates',
    'King Abdulaziz University': 'Saudi Arabia',
    'King Fahd University of Petroleum and Minerals': 'Saudi Arabia',
    'King Saud University': 'Saudi Arabia',
    'Lahore University of Management Sciences (LUMS)': 'Pakistan',
    'Ludwig Maximilian University of Munich': 'Germany',
    'Massachusetts Institute of Technology (MIT)': 'United States',
    'McGill University': 'Canada',
    'National University of Sciences and Technology (NUST)': 'Pakistan',
    'RWTH Aachen University': 'Germany',
    'Stanford University': 'United States',
    'Technical University of Munich': 'Germany',
    'UNSW Sydney': 'Australia',
    'United Arab Emirates University': 'United Arab Emirates',
    'Universiti Malaya (UM)': 'Malaysia',
    'Universiti Penyelidikan': 'Malaysia',
    'Universiti Teknologi Malaysia': 'Malaysia',
    'University College London (UCL)': 'United Kingdom',
    'University of Alberta': 'Canada',
    'University of British Columbia': 'Canada',
    'University of California, Berkeley': 'United States',
    'University of Cambridge': 'United Kingdom',
    'University of Delhi': 'India',
    'University of Edinburgh': 'United Kingdom',
    'University of Melbourne': 'Australia',
    'University of Oxford': 'United Kingdom',
    'University of Queensland': 'Australia',
    'University of Sydney': 'Australia',
    'University of Toronto': 'Canada',
    'University of Waterloo': 'Canada',
    'University of engineering and Technology (UET) Lahore': 'Pakistan',
    'University of the Punjab': 'Pakistan'
  },
  semesters: ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'],
  sections: ['A', 'B', 'C', 'D'],
  classes: ['All Clear', 'Dropped', 'Fail', 'Not Registered', 'Withdraw']
}

export const DEFAULT_STATS = {
  total_students: 10000,
  clear_rate: 65.45,
  status_counts: {
    'All Clear': 6545,
    'Not Registered': 874,
    Withdraw: 868,
    Fail: 866,
    Dropped: 847
  },
  dept_counts: {
    'Business Administration': { 'All Clear': 580, Dropped: 83, Fail: 65, 'Not Registered': 82, Withdraw: 67 },
    'Civil Engineering': { 'All Clear': 557, Dropped: 66, Fail: 73, 'Not Registered': 72, Withdraw: 70 },
    'Computer Science': { 'All Clear': 535, Dropped: 79, Fail: 69, 'Not Registered': 62, Withdraw: 82 },
    'Data Analytics': { 'All Clear': 536, Dropped: 75, Fail: 69, 'Not Registered': 67, Withdraw: 79 },
    'Data Science': { 'All Clear': 544, Dropped: 61, Fail: 78, 'Not Registered': 65, Withdraw: 70 },
    Economics: { 'All Clear': 571, Dropped: 84, Fail: 71, 'Not Registered': 84, Withdraw: 63 },
    'Graphic Design': { 'All Clear': 552, Dropped: 76, Fail: 63, 'Not Registered': 79, Withdraw: 55 },
    Mathematics: { 'All Clear': 511, Dropped: 64, Fail: 77, 'Not Registered': 70, Withdraw: 80 },
    'Mechanical Engineering': { 'All Clear': 534, Dropped: 62, Fail: 79, 'Not Registered': 64, Withdraw: 80 },
    Psychology: { 'All Clear': 535, Dropped: 60, Fail: 78, 'Not Registered': 80, Withdraw: 78 },
    'Software Engineering': { 'All Clear': 552, Dropped: 72, Fail: 65, 'Not Registered': 95, Withdraw: 70 },
    Statistics: { 'All Clear': 538, Dropped: 65, Fail: 79, 'Not Registered': 54, Withdraw: 74 }
  },
  pending_courses_dist: {
    0: { 'All Clear': 6545, Dropped: 0, Fail: 0, 'Not Registered': 0, Withdraw: 0 },
    1: { 'All Clear': 0, Dropped: 507, Fail: 515, 'Not Registered': 541, Withdraw: 534 },
    2: { 'All Clear': 0, Dropped: 217, Fail: 215, 'Not Registered': 203, Withdraw: 217 },
    3: { 'All Clear': 0, Dropped: 82, Fail: 102, 'Not Registered': 89, Withdraw: 74 },
    4: { 'All Clear': 0, Dropped: 41, Fail: 34, 'Not Registered': 41, Withdraw: 43 }
  }
}

export const INITIAL_BATCH_DATA = [
  {
    department: 'Mathematics',
    university: 'Massachusetts Institute of Technology (MIT)',
    degree: 'MS',
    semester: '3rd',
    pending_count: 0,
    prediction: 'All Clear',
    confidence: 100.0,
    risk_level: 'Safe (Low Risk)'
  },
  {
    department: 'Mechanical Engineering',
    university: 'Stanford University',
    degree: 'PhD',
    semester: '1st',
    pending_count: 0,
    prediction: 'All Clear',
    confidence: 100.0,
    risk_level: 'Safe (Low Risk)'
  },
  {
    department: 'Software Engineering',
    university: 'National University of Sciences and Technology (NUST)',
    degree: 'Mphil',
    semester: '3rd',
    pending_count: 2,
    prediction: 'Fail',
    confidence: 54.2,
    risk_level: 'High Academic Risk'
  },
  {
    department: 'Statistics',
    university: 'UNSW Sydney',
    degree: 'Master',
    semester: '2nd',
    pending_count: 1,
    prediction: 'Dropped',
    confidence: 48.7,
    risk_level: 'Critical Risk'
  },
  {
    department: 'Computer Science',
    university: 'Harvard University',
    degree: 'BS',
    semester: '4th',
    pending_count: 2,
    prediction: 'Not Registered',
    confidence: 58.9,
    risk_level: 'Administrative Risk'
  },
  {
    department: 'Data Analytics',
    university: 'University of Oxford',
    degree: 'BS',
    semester: '5th',
    pending_count: 1,
    prediction: 'Withdraw',
    confidence: 51.3,
    risk_level: 'Moderate Risk'
  }
]

