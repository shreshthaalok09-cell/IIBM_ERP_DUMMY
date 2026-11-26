/* Fictional records for the IIBM ERP prototype. Do not populate with real personal data. */
window.IIBMData = (() => {
  const employees = [
    {id:'EMP-1001',name:'Ananya Sharma',department:'Administration',checkin:'09:02 AM',status:'Present'},
    {id:'EMP-1002',name:'Rahul Mehta',department:'Faculty · Marketing',checkin:'09:18 AM',status:'Late'},
    {id:'EMP-1003',name:'Priya Nair',department:'Faculty · Finance',checkin:'08:47 AM',status:'Present'},
    {id:'EMP-1004',name:'Arjun Kapoor',department:'IT Services',checkin:'—',status:'Absent'},
    {id:'EMP-1005',name:'Meera Iyer',department:'Student Affairs',checkin:'08:56 AM',status:'Present'},
    {id:'EMP-1006',name:'Kabir Singh',department:'Faculty · Operations',checkin:'09:11 AM',status:'Present'}
  ];
  const students = [
    {id:'IIBM24031',name:'Aarav Verma',department:'BBA · Year 2',checkin:'09:04 AM',status:'Present'},
    {id:'IIBM24032',name:'Diya Patel',department:'MBA · Year 1',checkin:'08:51 AM',status:'Present'},
    {id:'IIBM24033',name:'Ishaan Gupta',department:'BBA · Year 3',checkin:'—',status:'Absent'},
    {id:'IIBM24034',name:'Anika Rao',department:'MBA · Year 2',checkin:'09:21 AM',status:'Late'},
    {id:'IIBM24035',name:'Vivaan Shah',department:'B.Com · Year 1',checkin:'08:58 AM',status:'Present'},
    {id:'IIBM24036',name:'Saanvi Das',department:'BBA · Year 2',checkin:'09:08 AM',status:'Present'}
  ];
  const notes = [
    {title:'Principles of Marketing',subject:'Marketing',tag:'BBA · Year 2',color:'indigo',body:'An introduction to customer value, market segmentation, targeting, positioning, and the marketing mix (4Ps).',date:'Nov 24, 2025'},
    {title:'Financial Accounting — Unit 3',subject:'Finance',tag:'MBA · Year 1',color:'emerald',body:'Revision notes on journal entries, trial balances, adjusting entries, and preparation of financial statements.',date:'Nov 21, 2025'},
    {title:'Organisational Behaviour',subject:'Management',tag:'BBA · Year 3',color:'amber',body:'Explore motivation theories, team dynamics, leadership styles, and organisational culture in the modern workplace.',date:'Nov 19, 2025'},
    {title:'Business Statistics: Regression',subject:'Quantitative Methods',tag:'MBA · Year 1',color:'sky',body:'Quick reference for correlation, simple linear regression, assumptions, and interpreting model output.',date:'Nov 17, 2025'},
    {title:'Business Communication',subject:'Communication',tag:'B.Com · Year 1',color:'rose',body:'A practical guide to professional email etiquette, report writing, presentations, and active listening.',date:'Nov 14, 2025'},
    {title:'Operations & Supply Chain',subject:'Operations',tag:'MBA · Year 2',color:'violet',body:'Core concepts covering process design, inventory management, lean operations, and supply-chain strategy.',date:'Nov 12, 2025'}
  ];
  return {employees,students,notes};
})();
