import api from '../api/axios';

export const openAuthenticatedFile = async (path, fileName) => {
  try {
    const response = await api.get(path, { responseType: 'blob' });
    const file = new Blob([response.data], { type: response.headers['content-type'] });
    
    const fileURL = URL.createObjectURL(file);
    
    // For PDFs: This opens in a new tab
    // For .docx: This will likely trigger a download
    const link = document.createElement('a');
    link.href = fileURL;
    link.target = '_blank';
    link.download = fileName; // Optional: forces download with this name
    link.click();
    
    // Cleanup
    setTimeout(() => URL.revokeObjectURL(fileURL), 100);
  } catch (error) {
    console.error("Could not download file", error);
  }
};