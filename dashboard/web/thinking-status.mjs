const labels = new Map(Object.entries({
  'Review your request': 'Reviewing your request',
  'Prepare workspace context': 'Gathering workspace context',
  'Compose a response using the results': 'Drafting your response',
  'Prepare the application workspace': 'Preparing your application',
  'Read the official grant listing': 'Reading the grant listing',
  'Prepare suggested edits': 'Preparing suggested edits',
  'Search Pharos and Arachne': 'Searching matching opportunities',
  'Search Grants.gov': 'Searching federal grants',
  'Read the funder notice': 'Reading the funder notice',
  'Read workspace records': 'Checking workspace records',
  'Prepare a task': 'Preparing your task',
  'Prepare a task update': 'Updating task details',
  'Prepare an application update': 'Preparing an application update',
  'Prepare a readiness update': 'Reviewing application readiness',
  'Check workspace information': 'Checking workspace details',
  'Compare next steps': 'Considering next steps',
  'Gather application sources': 'Gathering application sources',
  'Draft the narrative': 'Drafting your narrative',
  'Verify quotations against the sources': 'Checking source quotations',
  'Read the application form': 'Reading the application form',
  'Save the application in Documents': 'Saving your application',
  'Load organisation context': 'Reviewing your organisation',
  'Assemble a draft from saved sources': 'Drafting from saved sources',
  'Retrieve application materials': 'Gathering application materials',
  'Read the funder’s requirements': 'Reviewing funder requirements',
  'Prepare drafting request': 'Preparing your draft'
}));

export function thinkingLabel(step) {
  return (labels.get(step) || 'Reviewing your request') + '...';
}
