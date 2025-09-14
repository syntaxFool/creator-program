// Google Apps Script Code
// Deploy this as a web app in Google Apps Script console
// Make sure to set execution as "Anyone" and deploy as new version

function doPost(e) {
  try {
    // Log the received data for debugging
    console.log('Received POST request');
    console.log('postData:', e.postData);
    
    // Get the active spreadsheet (this script should be attached to your spreadsheet)
    var sheet = SpreadsheetApp.openById('1A_cFRqW5Ee2I6kQ7V8UND6_xkECXg0_J6iutuR_Lkp0').getSheetByName('dataSheet');
    
    // Parse form data
    var formData;
    if (e.postData && e.postData.contents) {
      // Try to parse as JSON first (for fetch requests)
      try {
        formData = JSON.parse(e.postData.contents);
        console.log('Parsed JSON form data:', formData);
      } catch (jsonError) {
        // If JSON parsing fails, try to parse as form-encoded data
        console.log('JSON parsing failed, trying form-encoded data');
        formData = {};
        var params = e.postData.contents.split('&');
        for (var i = 0; i < params.length; i++) {
          var pair = params[i].split('=');
          var key = decodeURIComponent(pair[0]);
          var value = decodeURIComponent(pair[1] || '');
          
          // Try to parse JSON values
          try {
            formData[key] = JSON.parse(value);
          } catch (parseError) {
            formData[key] = value;
          }
        }
        console.log('Parsed form-encoded data:', formData);
      }
    } else if (e.parameter) {
      // Handle URL parameters
      formData = e.parameter;
      console.log('Using URL parameters:', formData);
    } else {
      throw new Error('No post data received');
    }
    
    // Generate system fields
    var reffId = generateReffId();
    var timeStamp = new Date().toISOString();
    var currentLocation = generateMapsUrl(formData.latitude, formData.longitude, formData.basedIn);
    
    // Handle file uploads to Google Drive
    var driveFolder = DriveApp.getFolderById('1WgtRroiFhhtVvWFWWJDtWwlf9T8vQU2k');
    var uploadedFiles = {};
    
    // Process file uploads (base64 encoded files from frontend)
    var fileFields = ['profileScreenshot', 'insightsOverview', 'postReelInsights', 'audienceSection'];
    
    fileFields.forEach(function(fieldName) {
      if (formData[fieldName] && formData[fieldName].data) {
        try {
          var blob = Utilities.newBlob(
            Utilities.base64Decode(formData[fieldName].data),
            formData[fieldName].mimeType,
            fieldName + '_' + Date.now() + '_' + formData[fieldName].name
          );
          
          var file = driveFolder.createFile(blob);
          file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
          uploadedFiles[fieldName] = file.getUrl();
        } catch (error) {
          uploadedFiles[fieldName] = 'Upload failed: ' + error.message;
        }
      } else {
        uploadedFiles[fieldName] = '';
      }
    });
    
    // Prepare row data
    var rowData = [
      reffId,
      timeStamp,
      currentLocation,
      formData.fullName || '',
      formData.email || '',
      formData.contactNumber || '',
      formData.basedIn || '',
      formData.instagramUsername || '',
      formData.youtubeUsername || '',
      uploadedFiles.profileScreenshot,
      uploadedFiles.insightsOverview,
      uploadedFiles.postReelInsights,
      uploadedFiles.audienceSection,
      formData.servicesAvailed1 || '',
      formData.servicesAvailed2 || '',
      formData.collaborationInterests || '',
      formData.note || '',
      'Pending'
    ];
    
    // Add data to sheet
    console.log('Adding row to sheet:', rowData);
    sheet.appendRow(rowData);
    console.log('Row added successfully');
    
    // Return success response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Application submitted successfully!',
        reffId: reffId
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Log error for debugging
    console.error('Error in doPost:', error);
    console.error('Error stack:', error.stack);
    
    // Return error response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Error processing your application: ' + error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle OPTIONS requests for CORS preflight
function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT);
}

function generateReffId() {
  var date = new Date();
  var dateStr = date.getFullYear().toString() + 
                (date.getMonth() + 1).toString().padStart(2, '0') + 
                date.getDate().toString().padStart(2, '0');
  var randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return 'REF' + dateStr + '-' + randomSuffix;
}

function generateMapsUrl(latitude, longitude, address) {
  if (latitude && longitude) {
    return 'https://www.google.com/maps/search/?api=1&query=' + latitude + ',' + longitude;
  } else if (address) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
  }
  return '';
}

// Test function to add sample data
function testAddRow() {
  try {
    var sheet = SpreadsheetApp.openById('1A_cFRqW5Ee2I6kQ7V8UND6_xkECXg0_J6iutuR_Lkp0').getSheetByName('dataSheet');
    
    var testData = [
      'REF20250914-TEST',
      new Date().toISOString(),
      'https://maps.google.com/?q=Test+Location',
      'John Doe',
      'john@example.com',
      '+1234567890',
      'New York',
      '@johndoe',
      '@johnchannel',
      'No file uploaded',
      'No file uploaded',
      'No file uploaded',
      'No file uploaded',
      'Haircut',
      'Color Treatment',
      'Product Review, Styling Video',
      'Looking forward to collaboration!',
      'Pending'
    ];
    
    sheet.appendRow(testData);
    console.log('Test row added successfully');
    return 'Test row added!';
    
  } catch (error) {
    console.error('Error adding test row:', error);
    return 'Error: ' + error.message;
  }
}

// Function to add headers to the dataSheet
function addHeaders() {
  try {
    var sheet = SpreadsheetApp.openById('1A_cFRqW5Ee2I6kQ7V8UND6_xkECXg0_J6iutuR_Lkp0').getSheetByName('dataSheet');
    
    // Clear the first row if it exists
    if (sheet.getLastRow() > 0) {
      sheet.getRange(1, 1, 1, sheet.getLastColumn()).clearContent();
    }
    
    // Add headers in the first row
    var headers = [
      'Reference ID',           // A
      'Timestamp',             // B
      'Location URL',          // C
      'Full Name',             // D
      'Email',                 // E
      'Contact Number',        // F
      'Based In',              // G
      'Instagram Username',    // H
      'YouTube Username',      // I
      'Profile Screenshot',    // J
      'Insights Overview',     // K
      'Post/Reel Insights',    // L
      'Audience Section',      // M
      'Services Availed 1',    // N
      'Services Availed 2',    // O
      'Collaboration Interests', // P
      'Note',                  // Q
      'Status'                 // R
    ];
    
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format the header row
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#f0f0f0');
    headerRange.setBorder(true, true, true, true, true, true);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
    
    console.log('Headers added successfully to dataSheet');
    return 'SUCCESS: Headers added to dataSheet with ' + headers.length + ' columns';
    
  } catch (error) {
    console.error('Error adding headers:', error);
    return 'ERROR adding headers: ' + error.message;
  }
}

function doGet() {
  try {
    // Test sheet connection and add a test row
    var sheet = SpreadsheetApp.openById('1A_cFRqW5Ee2I6kQ7V8UND6_xkECXg0_J6iutuR_Lkp0').getSheetByName('dataSheet');
    
    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      var headers = [
        'Reference ID', 'Timestamp', 'Location', 'Full Name', 'Email', 'Contact Number',
        'Based In', 'Instagram Username', 'YouTube Username', 'Profile Screenshot',
        'Insights Overview', 'Post/Reel Insights', 'Audience Section', 'Services Availed 1',
        'Services Availed 2', 'Collaboration Interests', 'Note', 'Status'
      ];
      sheet.appendRow(headers);
    }
    
    // Add a test row
    var testRow = [
      'TEST-' + Date.now(),
      new Date().toISOString(),
      'Test Location',
      'Test User',
      'test@example.com',
      '1234567890',
      'Test City',
      '@testuser',
      '@testchannel',
      'No file',
      'No file',
      'No file', 
      'No file',
      'Test Service 1',
      'Test Service 2',
      'Test Collaboration',
      'Test Note',
      'Test'
    ];
    
    sheet.appendRow(testRow);
    
    return ContentService
      .createTextOutput('SUCCESS: Test row added to dataSheet! Sheet has ' + sheet.getLastRow() + ' rows.')
      .setMimeType(ContentService.MimeType.TEXT);
      
  } catch (error) {
    return ContentService
      .createTextOutput('ERROR: ' + error.message + ' | Stack: ' + error.stack)
      .setMimeType(ContentService.MimeType.TEXT);
  }
}
