const form = document.getElementById('mtlsForm');
const certYes = document.getElementById('certYes');
const certNo = document.getElementById('certNo');
const noCertAlert = document.getElementById('noCertAlert');
const certUploadSection = document.getElementById('certUploadSection');
const certRequestLink = document.getElementById('certRequestLink');

// Handle certificate radio button changes
certYes.addEventListener('change', function() {
if (this.checked) {
noCertAlert.classList.add('hidden');
certUploadSection.classList.remove('hidden');
}
});

certNo.addEventListener('change', function() {
if (this.checked) {
noCertAlert.classList.remove('hidden');
certUploadSection.classList.add('hidden');
}
});

// Update certificate request link (replace with actual URL)
certRequestLink.addEventListener('click', function(e) {
e.preventDefault();
// Replace this URL with your actual certificate request application URL
window.open('https://oml.service-now.com/com.glideapp.servicecatalog_cat_item_view.do?v=1&sysparm_id=6e66b07c1b08d610f379c84e0d4bcb15&sysparm_link_parent=f9981c3adb1b9010d5f6e76405961913&sysparm_catalog=e6860487db2c1c14d5f6e764059619ce&sysparm_catalog_view=catalog_technical&sysparm_view=catalogs_default', '_blank');
});

// Form submission
form.addEventListener('submit', function(e) {
e.preventDefault();

const hasCertificate = document.querySelector('input[name="hasCertificate"]:checked').value;

if (hasCertificate === 'no') {
alert('Please request an MTLS certificate before submitting this form.');
return;
}

const formData = {
hasCertificate: hasCertificate,
certificateFile: document.getElementById('certFile').files[0]?.name || 'Not uploaded',
emailAddress: document.getElementById('emailAddress').value || 'Not provided',
apiType: document.getElementById('apiType').value,
apiAccess: document.querySelector('input[name="apiAccess"]:checked').value,
clientDescription: document.getElementById('clientDescription').value || 'No description provided'
};

console.log('Form submitted:', formData);
alert('Request submitted successfully!\n\nDetails:\n' + 
'API Type: ' + formData.apiType.toUpperCase() + '\n' +
'Access: ' + formData.apiAccess.toUpperCase() + '\n' +
'Certificate: ' + (formData.certificateFile !== 'Not uploaded' ? 'Uploaded' : 'Email provided') + '\n' +
'Client Info: ' + (formData.clientDescription !== 'No description provided' ? 'Provided' : 'Not provided'));

// Here you would typically send the data to your backend
// form.reset();
});