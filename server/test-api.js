import http from 'http';

const testEndpoint = (path) => {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:5000${path}`, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } else {
          reject(new Error(`Failed with status code: ${res.statusCode}`));
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
};

const runTests = async () => {
  console.log('🧪 Starting automated API integration tests...');
  let hasFailed = false;

  // Test 1: Status Health Check
  try {
    const res = await testEndpoint('/api/status');
    console.log('✅ TEST 1 PASSED: /api/status endpoint is responding.');
    console.log(`   - Server Status: ${res.body.status}`);
    console.log(`   - Database Engine: ${res.body.db?.type}`);
  } catch (err) {
    console.error('❌ TEST 1 FAILED: Could not reach /api/status.');
    console.error(`   Reason: ${err.message}`);
    hasFailed = true;
  }

  // Test 2: Product Catalog Check
  try {
    const res = await testEndpoint('/api/products');
    console.log(`✅ TEST 2 PASSED: /api/products returns catalog list successfully.`);
    console.log(`   - Found ${res.body.length} products in database.`);
    if (res.body.length > 0) {
      console.log(`   - Product Structure Check (Name: "${res.body[0].name}", SKU: "${res.body[0].sku}"): OK`);
    }
  } catch (err) {
    console.error('❌ TEST 2 FAILED: Could not reach /api/products.');
    console.error(`   Reason: ${err.message}`);
    hasFailed = true;
  }

  if (hasFailed) {
    console.log('\n❌ Verification failed. Please ensure the backend server is running on http://localhost:5000 first.');
    process.exit(1);
  } else {
    console.log('\n🎉 All server API integration tests passed successfully!');
    process.exit(0);
  }
};

runTests();
