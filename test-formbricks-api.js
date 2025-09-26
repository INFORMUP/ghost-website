// Test script for Formbricks API proxy
// Copy and paste this into your browser console when on http://localhost:2368

// Test 1: Hello World endpoint
console.log('Testing Hello World endpoint...');
fetch('http://localhost:2368/ghost/api/content/formbricks/hello')
  .then(response => response.json())
  .then(data => {
    console.log('✅ Hello endpoint response:', data);
    if (data.message === 'Hello from Formbricks proxy!') {
      console.log('✅ Hello endpoint working correctly!');
    }
  })
  .catch(error => {
    console.error('❌ Hello endpoint error:', error);
  });

// Test 2: Get survey responses (you'll need to add a valid survey ID)
// Uncomment and replace SURVEY_ID with an actual survey ID to test
/*
const surveyId = 'YOUR_SURVEY_ID_HERE';
console.log('Testing survey responses endpoint...');
fetch(`http://localhost:2368/ghost/api/content/formbricks/responses/${surveyId}`)
  .then(response => response.json())
  .then(data => {
    console.log('✅ Survey responses:', data);
  })
  .catch(error => {
    console.error('❌ Survey responses error:', error);
  });
*/

// Test 3: Get survey details
// Uncomment and replace SURVEY_ID with an actual survey ID to test
/*
const surveyId = 'YOUR_SURVEY_ID_HERE';
console.log('Testing survey details endpoint...');
fetch(`http://localhost:2368/ghost/api/content/formbricks/survey/${surveyId}`)
  .then(response => response.json())
  .then(data => {
    console.log('✅ Survey details:', data);
  })
  .catch(error => {
    console.error('❌ Survey details error:', error);
  });
*/

console.log('To test the survey endpoints, uncomment the code and replace YOUR_SURVEY_ID_HERE with an actual survey ID');