// Test script to demonstrate collaborative commenting system
const WebSocket = require('ws');

// Test configuration
const API_BASE = 'http://localhost:5000';
const WS_URL = 'ws://localhost:5000/ws';

// Simulate two users for collaborative testing
const testUsers = [
  { id: 'user1', email: 'alice@example.com', firstName: 'Alice' },
  { id: 'user2', email: 'bob@example.com', firstName: 'Bob' }
];

// Test project data
const testProject = {
  id: 'test-project-123',
  title: 'Collaborative Ebook Test',
  chapters: [
    { number: 1, title: 'Introduction', content: 'This is the introduction chapter content.' },
    { number: 2, title: 'Getting Started', content: 'This chapter covers the basics.' }
  ]
};

async function createTestComment(projectId, userId, chapterNumber, content) {
  try {
    const response = await fetch(`${API_BASE}/api/projects/${projectId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer test-token-${userId}` // Mock auth
      },
      body: JSON.stringify({
        chapterNumber,
        content,
        position: { start: 0, end: 10 } // Mock text selection
      })
    });
    
    if (response.ok) {
      const comment = await response.json();
      console.log(`✓ Comment created by ${userId}:`, comment);
      return comment;
    } else {
      console.log(`✗ Failed to create comment:`, await response.text());
    }
  } catch (error) {
    console.log(`✗ Error creating comment:`, error.message);
  }
}

async function getProjectComments(projectId, chapterNumber) {
  try {
    const response = await fetch(`${API_BASE}/api/projects/${projectId}/comments?chapterNumber=${chapterNumber}`, {
      headers: {
        'Authorization': 'Bearer test-token-user1' // Mock auth
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log(`✓ Retrieved ${data.comments.length} comments for chapter ${chapterNumber}`);
      return data.comments;
    } else {
      console.log(`✗ Failed to get comments:`, await response.text());
    }
  } catch (error) {
    console.log(`✗ Error getting comments:`, error.message);
  }
}

function connectWebSocket(userId, projectId) {
  const ws = new WebSocket(WS_URL);
  
  ws.on('open', () => {
    console.log(`✓ WebSocket connected for ${userId}`);
    
    // Join project room
    ws.send(JSON.stringify({
      type: 'join_project',
      projectId,
      userId
    }));
  });
  
  ws.on('message', (data) => {
    const message = JSON.parse(data.toString());
    console.log(`📩 ${userId} received:`, message.type, message);
  });
  
  ws.on('error', (error) => {
    console.log(`✗ WebSocket error for ${userId}:`, error.message);
  });
  
  return ws;
}

async function demonstrateCollaboration() {
  console.log('🚀 Starting Collaborative Comment System Demo\n');
  
  // 1. Connect WebSocket clients for both users
  console.log('1. Connecting WebSocket clients...');
  const ws1 = connectWebSocket('user1', testProject.id);
  const ws2 = connectWebSocket('user2', testProject.id);
  
  // Wait for connections
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 2. User 1 creates a comment on Chapter 1
  console.log('\n2. User 1 (Alice) adds a comment to Chapter 1...');
  await createTestComment(
    testProject.id, 
    'user1', 
    1, 
    'This introduction could use more context about the target audience.'
  );
  
  // 3. User 2 creates a comment on the same chapter
  console.log('\n3. User 2 (Bob) adds a comment to Chapter 1...');
  await createTestComment(
    testProject.id, 
    'user2', 
    1, 
    'I agree with Alice. Maybe we should add a section about prerequisites?'
  );
  
  // 4. User 1 creates a comment on Chapter 2
  console.log('\n4. User 1 (Alice) adds a comment to Chapter 2...');
  await createTestComment(
    testProject.id, 
    'user1', 
    2, 
    'The examples in this chapter are excellent!'
  );
  
  // 5. Retrieve all comments for Chapter 1
  console.log('\n5. Retrieving all comments for Chapter 1...');
  await getProjectComments(testProject.id, 1);
  
  // 6. Retrieve all comments for Chapter 2
  console.log('\n6. Retrieving all comments for Chapter 2...');
  await getProjectComments(testProject.id, 2);
  
  // Close connections
  setTimeout(() => {
    ws1.close();
    ws2.close();
    console.log('\n✅ Demo completed! Check the ebook generator UI to see the collaborative features in action.');
  }, 2000);
}

// Run the demonstration
demonstrateCollaboration().catch(console.error);