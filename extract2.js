import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const folder = path.join(__dirname, 'www.rlklegals.com');
const files = ['index.html', 'about.html', 'practice-areas.html', 'contact.html', 'gallery.html'];

const output = {};

files.forEach(file => {
  const filePath = path.join(folder, file);
  if (fs.existsSync(filePath)) {
    const html = fs.readFileSync(filePath, 'utf-8');
    const $ = cheerio.load(html);
    
    // Remove scripts and styles
    $('script, style').remove();
    
    // Get clean text
    const text = $('body').text().replace(/\s+/g, ' ').trim();
    
    output[file] = { text };
  }
});

fs.writeFileSync(path.join(__dirname, 'full_extracted_data.json'), JSON.stringify(output, null, 2));
console.log('Extraction complete. Saved to full_extracted_data.json');
