import fs from 'fs';
const content = fs.readFileSync('docs/plans/pages/Airbnb.md', 'utf8');
const match = content.match(/```page-spec\n([\s\S]*?)\n```/);
if (!match) { console.log('No page-spec found'); process.exit(1); }
try {
  const data = JSON.parse(match[1]);
  console.log('JSON parsed successfully');
  
  function addStatesToItems(items) {
    if (!Array.isArray(items)) return;
    items.forEach(item => {
      if (!item.states) {
        item.states = ['default'];
      }
      // Also add states to nested children that are objects
      if (item.children && Array.isArray(item.children)) {
        item.children.forEach(child => {
          if (typeof child === 'object' && child !== null && !child.states) {
            child.states = ['default'];
          }
        });
      }
    });
  }
  
  data.pages.forEach(page => {
    page.sections.forEach(section => {
      addStatesToItems(section.items);
    });
  });
  
  const newJson = JSON.stringify(data, null, 2);
  const newContent = content.replace(/```page-spec\n[\s\S]*?\n```/, '```page-spec\n' + newJson + '\n```');
  fs.writeFileSync('docs/plans/pages/Airbnb.md', newContent);
  console.log('States added successfully (including nested children)');
} catch (e) {
  console.log('JSON parse error:', e.message);
}
