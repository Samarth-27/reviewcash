export const today   = () => new Date().toISOString().slice(0,10);
export const addDays = n => { const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); };
export const uid     = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
export const currency= n => `₹${Number(n||0).toLocaleString("en-IN")}`;
export const isEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export const STATUS = {
  pending_verification: { bg:"#fff7e6", color:"#d46b08", label:"⏳ Pending Verification" },
  verified:             { bg:"#e6f7ff", color:"#0958d9", label:"✅ Order Verified" },
  rejected:             { bg:"#fff1f0", color:"#cf1322", label:"❌ Rejected" },
  delivered:            { bg:"#f0f5ff", color:"#2f54eb", label:"📬 Delivered" },
  review_submitted:     { bg:"#f9f0ff", color:"#722ed1", label:"⭐ Review Submitted" },
  cashback_approved:    { bg:"#f6ffed", color:"#389e0d", label:"💰 Cashback Approved" },
  paid:                 { bg:"#f0fff4", color:"#135200", label:"✓ Paid" },
  submitted:            { bg:"#fff7e6", color:"#d46b08", label:"📤 Submitted" },
  approved:             { bg:"#f6ffed", color:"#389e0d", label:"✅ Approved" },
  scheduled:            { bg:"#e6f7ff", color:"#0958d9", label:"📅 Scheduled" },
  failed:               { bg:"#fff1f0", color:"#cf1322", label:"❌ Failed" },
};
