const http = require('http');

function fetchRoute(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000${path}`, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ status: res.statusCode, length: data.length, body: data });
      });
    }).on('error', reject);
  });
}

async function runTests() {
  const routes = [
    { path: '/', title: 'Homepage', checks: ['Thomas Everette Jr.', 'Affordable &amp; Workforce Housing', 'thomas-everette-jr-executive-office.webp'] },
    { path: '/affordable-workforce-housing', title: 'Affordable Housing Page', checks: ['Affordable &amp; Workforce Housing Development in North Carolina', 'Residential development project in progress', 'Thomas Everette Jr. at a residential development site', 'Location withheld until project completion'] },
    { path: '/thomas-everette-jr', title: 'Founder Story', checks: ['Thomas Everette Jr.', 'thomas-everette-jr-executive-office.webp', 'community-focused housing and responsible neighborhood development'] },
    { path: '/news/thomas-everette-jr-llc-expands-focus-on-affordable-and-workforce-housing', title: 'New Article', checks: ['Thomas Everette Jr., LLC Expands Focus on Affordable and Workforce Housing', 'Growing Need for Attainable Housing', 'Workforce Housing &amp; Affordable Rental Communities'] },
    { path: '/contact', title: 'Contact Page', checks: ['Affordable or Workforce Housing', 'facebook.com/thomaseverettejrllc', 'instagram.com/thomaseverettejrllc', 'linkedin.com/in/thomas-j-everette-87109b405'] },
    { path: '/multifamily-investments', title: 'Multifamily Page', checks: ['Affordable Rental Communities', 'Workforce Apartments', 'Housing Rehabilitation', 'Preservation of Existing Housing'] },
    { path: '/development-projects', title: 'Development Projects Page', checks: ['Attainable Single-Family Homes', 'Residential Communities', 'Public-Private Housing Opportunities'] },
    { path: '/investor-relations', title: 'Investor Relations Page', checks: ['Affordable &amp; Workforce Housing'] }
  ];

  console.log('--- Testing Routes on http://localhost:3000 ---');
  for (const r of routes) {
    try {
      const res = await fetchRoute(r.path);
      const passed = res.status === 200 && r.checks.every(c => res.body.includes(c));
      console.log(`[${passed ? 'PASS' : 'FAIL'}] ${r.title} (${r.path}) - Status: ${res.status}`);
      if (!passed) {
        for (const c of r.checks) {
          if (!res.body.includes(c)) {
            console.error(`   Missing check: "${c}"`);
          }
        }
      }
    } catch (e) {
      console.error(`[ERROR] ${r.title} (${r.path}) - ${e.message}`);
    }
  }
}

runTests();
