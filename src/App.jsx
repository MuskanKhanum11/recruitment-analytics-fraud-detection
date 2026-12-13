import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  ShieldCheck, Search, CheckCircle2, XCircle, Clock, Users, Target,
  Award, AlertTriangle, ChevronRight, ChevronLeft, Info, FlaskConical,
  LayoutDashboard, ListFilter, ShieldAlert, BarChart3, BookOpen, Building2,
  Mail, LockKeyhole, UserRound, Upload, FileText, LogOut, ArrowRight,
  BriefcaseBusiness, Check, Plus, Eye, EyeOff, MapPin, GraduationCap,
  CalendarDays, SlidersHorizontal, UserRoundCheck, ClipboardList, X,
} from "lucide-react";

// =============================================================================
// REAL DATA -- every figure below traces to Phases 1-6's verified outputs.
// CANDIDATES is all 600 cleaned records: [id, name, job, dept, date, statusIdx, flagged]
// =============================================================================

const STATUS_CODES = ["Applied", "Under Review", "Shortlisted", "Interview Scheduled", "Interviewed", "Offer Extended", "Hired", "Rejected", "Withdrawn"];
const ACCESS_ROLES = [
  { value: "candidate", label: "Candidate", icon: UserRound },
  { value: "company_hr", label: "Company HR", icon: Building2 },
  { value: "agency_hr", label: "Recruitment Firm HR", icon: Users },
];

const JOBS = [
  { id: "J-104", title: "Frontend Engineer", company: "Northstar Labs", location: "Bengaluru", type: "Full-time", department: "Technology", salary: "₹12–18 LPA", description: "Build accessible product experiences with React and a thoughtful product team.", skills: ["React", "JavaScript", "CSS"] },
  { id: "J-105", title: "Product Designer", company: "Orbit Finance", location: "Mumbai / Remote", type: "Full-time", department: "Creative", salary: "₹10–15 LPA", description: "Shape simple, trustworthy tools for people managing their money.", skills: ["Figma", "Research", "Prototyping"] },
  { id: "J-106", title: "People Operations Executive", company: "Mosaic Group", location: "Delhi NCR", type: "Full-time", department: "Human Resources", salary: "₹6–9 LPA", description: "Help a growing company build excellent candidate and employee experiences.", skills: ["HRIS", "Communication", "Operations"] },
  { id: "J-107", title: "Content Marketing Specialist", company: "Fieldwork", location: "Remote", type: "Contract", department: "Sales & Marketing", salary: "₹7–11 LPA", description: "Turn customer insight into clear, useful stories that move the business forward.", skills: ["Writing", "SEO", "Analytics"] },
];

const readStored = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; } catch { return fallback; }
};

const CANDIDATES = [
[1,"Mohan Reddy","Data Entry Operator","Operations","2026-04-28",5,0],
[2,"Lakshmi Singh","Backend Operations Executive","Operations","2026-02-24",7,0],
[3,"Divya Bhat","Content Writer","Creative","2026-01-11",1,0],
[4,"Gurpreet Sharma","Office Administrator","Operations","2026-04-11",6,0],
[5,"Divya Joshi","Delivery Executive","Logistics","2026-06-17",5,0],
[6,"Bhavna Trivedi","Data Entry Operator","Operations","2026-04-23",7,0],
[7,"Tanvi Sheikh","Graphic Designer","Creative","2026-07-04",1,0],
[8,"Manpreet Patel","Housekeeping Staff","Operations","2026-05-05",7,0],
[9,"Anitha Bose","HR Executive","Human Resources","2026-07-15",0,0],
[10,"Pooja Desai","Business Development Executive","Sales & Marketing","2026-07-05",0,1],
[11,"Manoj Pandey","Office Administrator","Operations","2026-06-12",2,0],
[12,"Sneha Das","Digital Marketing Executive","Sales & Marketing","2026-01-14",0,0],
[13,"Tanvi Bose","HR Executive","Human Resources","2026-06-29",6,0],
[14,"Simran Reddy","HR Executive","Human Resources","2026-05-10",3,1],
[15,"Ritu Pandey","Receptionist","Operations","2026-05-25",0,0],
[16,"Vidya Patel","Housekeeping Staff","Operations","2026-03-15",7,0],
[17,"Farhan Chauhan","Content Writer","Creative","2026-04-20",7,0],
[18,"Amit Bose","Office Administrator","Operations","2026-04-09",0,0],
[19,"Pooja Chatterjee","Customer Support Executive","Customer Service","2026-05-04",7,0],
[20,"Nikhil Bose","Graphic Designer","Creative","2026-02-08",4,0],
[21,"Karthik Agarwal","Data Entry Operator","Operations","2026-02-19",7,0],
[22,"Bhavna Khan","Retail Sales Associate","Sales & Marketing","2026-01-21",4,0],
[23,"Aryan Kumar","Field Sales Executive","Sales & Marketing","2026-03-29",1,0],
[24,"Harpreet Iyer","Digital Marketing Executive","Sales & Marketing","2026-02-28",7,0],
[25,"Deepika Mukherjee","Office Administrator","Operations","2026-02-19",3,0],
[26,"Ashok Sheikh","Warehouse Associate","Logistics","2026-07-11",0,1],
[27,"Ashok Reddy","Graphic Designer","Creative","2026-05-03",1,0],
[28,"Arjun Nair","Backend Operations Executive","Operations","2026-03-03",7,0],
[29,"Vinod Khan","HR Executive","Human Resources","2026-03-20",2,0],
[30,"Nikhil Bhatia","Receptionist","Operations","2026-05-04",4,0],
[31,"Zoya Shetty","Business Development Executive","Sales & Marketing","2026-05-09",7,1],
[32,"Manpreet Chandra","Graphic Designer","Creative","2026-03-22",1,0],
[33,"Manpreet Trivedi","Office Administrator","Operations","2026-03-24",4,0],
[34,"Ananya Gupta","Telecaller","Sales & Marketing","2026-01-24",7,0],
[35,"Karthik Menon","Software Developer","Technology","2026-01-06",7,0],
[36,"Anitha Joshi","Data Entry Operator","Operations","2026-01-19",7,0],
[37,"Nikhil Joshi","Software Developer","Technology","2026-01-30",7,1],
[38,"Preeti Shetty","Graphic Designer","Creative","2026-02-17",7,0],
[39,"Geeta Kumar","Delivery Executive","Logistics","2026-06-09",0,0],
[40,"Nikhil Kulkarni","Business Development Executive","Sales & Marketing","2026-02-07",6,0],
[41,"Ravi Sharma","Field Sales Executive","Sales & Marketing","2026-05-26",8,0],
[42,"Nikhil Desai","Telecaller","Sales & Marketing","2026-05-30",5,0],
[43,"(missing)","Receptionist","Operations","2026-03-20",7,1],
[44,"Gurpreet Mukherjee","Field Sales Executive","Sales & Marketing","2026-04-04",2,0],
[45,"Rohan Malhotra","Digital Marketing Executive","Sales & Marketing","2026-07-19",8,1],
[46,"Simran Iyer","Housekeeping Staff","Operations","2026-03-02",7,0],
[47,"Vikram Sharma","Office Administrator","Operations","2026-05-03",7,0],
[48,"Rakesh Gupta","Telecaller","Sales & Marketing","2026-05-30",3,0],
[49,"Ganesh Rao","Field Sales Executive","Sales & Marketing","2026-07-03",4,0],
[50,"Vinod Chatterjee","Software Developer","Technology","2026-07-10",7,0],
[51,"Lakshmi Bhatia","Telecaller","Sales & Marketing","2026-02-12",0,0],
[52,"Shreya Menon","Content Writer","Creative","2026-04-09",7,0],
[53,"Prakash Trivedi","Digital Marketing Executive","Sales & Marketing","2026-02-02",2,0],
[54,"Sneha Kulkarni","Data Entry Operator","Operations","2026-05-10",8,0],
[55,"Rakesh Menon","Data Entry Operator","Operations","2026-05-12",4,0],
[56,"Nisha Desai","Field Sales Executive","Sales & Marketing","2026-03-19",0,0],
[57,"Deepika Pandey","Delivery Executive","Logistics","2026-03-10",0,0],
[58,"Farhan Agarwal","Business Development Executive","Sales & Marketing","2026-03-25",0,0],
[59,"Aditi Chatterjee","Housekeeping Staff","Operations","2026-03-03",1,0],
[60,"(missing)","Field Sales Executive","Sales & Marketing","2026-05-29",1,0],
[61,"Rajesh Sheikh","Accountant","Finance","2026-06-21",0,0],
[62,"Lakshmi Sharma","Content Writer","Creative","2026-07-09",4,0],
[63,"Lakshmi Malhotra","Customer Support Executive","Customer Service","2026-01-11",3,0],
[64,"Rohan Sharma","Content Writer","Creative","2026-02-26",7,0],
[65,"Alok Chandra","Field Sales Executive","Sales & Marketing","2026-03-03",7,1],
[66,"Radha Patel","Office Administrator","Operations","2026-04-04",7,0],
[67,"Amit Pillai","Backend Operations Executive","Operations","2026-01-15",7,0],
[68,"Vinod Desai","Office Administrator","Operations","2026-01-29",4,0],
[69,"Nikhil Malhotra","Receptionist","Operations","2026-06-22",7,0],
[70,"Anitha Bose","Delivery Executive","Logistics","2026-06-26",7,0],
[71,"Anitha Singh","Delivery Executive","Logistics","2026-04-11",7,0],
[72,"Ananya Agarwal","Field Sales Executive","Sales & Marketing","2026-02-16",4,1],
[73,"Nisha Kapoor","Delivery Executive","Logistics","2026-05-14",7,1],
[74,"Pooja Naidu","Graphic Designer","Creative","2026-06-01",2,0],
[75,"Suresh Kulkarni","Retail Sales Associate","Sales & Marketing","2026-01-24",7,0],
[76,"Gurpreet Khan","Receptionist","Operations","2026-05-11",7,0],
[77,"Swati Naidu","Field Sales Executive","Sales & Marketing","2026-06-23",7,0],
[78,"Simran Agarwal","Retail Sales Associate","Sales & Marketing","2026-06-12",7,0],
[79,"Shreya Chandra","Business Development Executive","Sales & Marketing","2026-04-13",5,0],
[80,"Gurpreet Saxena","HR Executive","Human Resources","2026-05-18",7,0],
[81,"Imran Gupta","Field Sales Executive","Sales & Marketing","2026-07-12",7,0],
[82,"Ananya Reddy","Digital Marketing Executive","Sales & Marketing","2026-06-01",7,0],
[83,"Vishal Das","Office Administrator","Operations","2026-05-26",7,0],
[84,"Arjun Kumar","Telecaller","Sales & Marketing","2026-05-18",7,0],
[85,"Ganesh Verma","Office Administrator","Operations","2026-05-15",4,0],
[86,"Zoya Gupta","Data Entry Operator","Operations","2026-01-16",5,0],
[87,"Nisha Chatterjee","Field Sales Executive","Sales & Marketing","2026-02-16",7,0],
[88,"Swati Chandra","HR Executive","Human Resources","2026-03-23",0,0],
[89,"Anitha Saxena","Warehouse Associate","Logistics","2026-05-13",6,0],
[90,"Geeta Yadav","Graphic Designer","Creative","2026-01-12",1,0],
[91,"Farhan Verma","Graphic Designer","Creative","2026-04-08",7,0],
[92,"Zoya Sharma","Data Entry Operator","Operations","2026-05-21",7,0],
[93,"Naveen Yadav","Content Writer","Creative","2026-04-10",8,0],
[94,"Kritika Singh","Telecaller","Sales & Marketing","2026-03-24",7,0],
[95,"Ritu Sharma","Data Entry Operator","Operations","2026-03-16",7,0],
[96,"Yash Sheikh","Backend Operations Executive","Operations","2026-02-12",7,0],
[97,"Gurpreet Chatterjee","Office Administrator","Operations","2026-05-19",6,0],
[98,"Divya Bose","Accountant","Finance","2026-04-29",0,0],
[99,"Rehan Kumar","Digital Marketing Executive","Sales & Marketing","2026-05-09",7,0],
[100,"Gurpreet Reddy","Warehouse Associate","Logistics","2026-03-30",4,0],
[101,"Aditi Pillai","Digital Marketing Executive","Sales & Marketing","2026-03-15",7,0],
[102,"Ganesh Pillai","Customer Support Executive","Customer Service","2026-04-10",5,0],
[103,"Gurpreet Bhat","Software Developer","Technology","2026-05-07",7,0],
[104,"Shreya Chandra","Graphic Designer","Creative","2026-06-19",1,0],
[105,"Ayesha Kulkarni","Telecaller","Sales & Marketing","2026-01-06",4,0],
[106,"Nisha Reddy","Digital Marketing Executive","Sales & Marketing","2026-01-31",7,0],
[107,"Chetan Pillai","Backend Operations Executive","Operations","2026-06-28",7,1],
[108,"Neha Verma","Receptionist","Operations","2026-05-13",7,0],
[109,"Amit Pillai","Content Writer","Creative","2026-03-14",0,0],
[110,"Alok Chandra","Field Sales Executive","Sales & Marketing","2026-02-28",7,1],
[111,"Anitha Singh","Digital Marketing Executive","Sales & Marketing","2026-04-02",1,0],
[112,"Zoya Shetty","Delivery Executive","Logistics","2026-02-12",0,1],
[113,"Ganesh Iyer","Business Development Executive","Sales & Marketing","2026-07-02",0,0],
[114,"Nisha Agarwal","Digital Marketing Executive","Sales & Marketing","2026-04-07",0,1],
[115,"Aditi Naidu","Retail Sales Associate","Sales & Marketing","2026-05-12",7,0],
[116,"Lakshmi Das","Warehouse Associate","Logistics","2026-05-09",7,0],
[117,"Amit Bhatia","Field Sales Executive","Sales & Marketing","2026-03-22",2,0],
[118,"Deepika Mishra","Telecaller","Sales & Marketing","2026-03-18",7,0],
[119,"Priya Malhotra","Delivery Executive","Logistics","2026-07-13",6,0],
[120,"Nisha Sharma","Data Entry Operator","Operations","2026-01-16",7,0],
[121,"Sunita Mukherjee","Business Development Executive","Sales & Marketing","2026-02-17",7,0],
[122,"Simran Singh","Backend Operations Executive","Operations","2026-04-29",7,0],
[123,"Vikram Mukherjee","Field Sales Executive","Sales & Marketing","2026-04-13",1,0],
[124,"Geeta Chatterjee","Backend Operations Executive","Operations","2026-07-06",2,0],
[125,"Nikhil Chandra","Data Entry Operator","Operations","2026-04-16",0,0],
[126,"Ayesha Bose","Customer Support Executive","Customer Service","2026-05-01",0,0],
[127,"Ananya Kumar","Receptionist","Operations","2026-07-06",7,0],
[128,"Preeti Mukherjee","HR Executive","Human Resources","2026-02-15",4,0],
[129,"Anitha Bose","Telecaller","Sales & Marketing","2026-01-06",2,0],
[130,"Neha Sharma","Data Entry Operator","Operations","2026-03-22",0,0],
[131,"Aryan Patel","Software Developer","Technology","2026-02-10",7,0],
[132,"Alok Mukherjee","Delivery Executive","Logistics","2026-01-09",6,0],
[133,"(missing)","Data Entry Operator","Operations","2026-03-14",7,1],
[134,"Ananya Yadav","Content Writer","Creative","2026-03-23",7,0],
[135,"Jasleen Chauhan","Data Entry Operator","Operations","2026-05-22",0,0],
[136,"Vishal Kumar","Office Administrator","Operations","2026-01-14",2,0],
[137,"Rakesh Pillai","Retail Sales Associate","Sales & Marketing","2026-04-17",2,0],
[138,"Rahul Malhotra","Digital Marketing Executive","Sales & Marketing","2026-03-02",2,0],
[139,"Arjun Mukherjee","Backend Operations Executive","Operations","2026-05-18",3,0],
[140,"Deepika Trivedi","Retail Sales Associate","Sales & Marketing","2026-04-08",4,0],
[141,"Kritika Chatterjee","Digital Marketing Executive","Sales & Marketing","2026-06-06",1,0],
[142,"Rehan Trivedi","Delivery Executive","Logistics","2026-03-07",1,0],
[143,"Karthik Bhatia","Digital Marketing Executive","Sales & Marketing","2026-01-20",0,0],
[144,"Manoj Chauhan","Business Development Executive","Sales & Marketing","2026-03-25",7,1],
[145,"Kritika Patel","Business Development Executive","Sales & Marketing","2026-03-26",6,0],
[146,"Bhavna Bose","Warehouse Associate","Logistics","2026-01-22",0,1],
[147,"Nikhil Kulkarni","Backend Operations Executive","Operations","2026-04-22",7,0],
[148,"Ravi Singh","Receptionist","Operations","2026-06-15",7,0],
[149,"Harpreet Pillai","Housekeeping Staff","Operations","2026-03-14",7,0],
[150,"Shreya Saxena","Receptionist","Operations","2026-04-06",7,0],
[151,"Geeta Gupta","Graphic Designer","Creative","2026-01-14",0,1],
[152,"Tanvi Chandra","Field Sales Executive","Sales & Marketing","2026-02-26",7,0],
[153,"Radha Joshi","Graphic Designer","Creative","2026-03-28",4,0],
[154,"Simran Trivedi","Software Developer","Technology","2026-06-01",7,0],
[155,"Sanjay Menon","Delivery Executive","Logistics","2026-05-27",7,0],
[156,"Zoya Kulkarni","Delivery Executive","Logistics","2026-07-12",1,0],
[157,"Harpreet Joshi","Housekeeping Staff","Operations","2026-06-29",4,0],
[158,"Karthik Reddy","Delivery Executive","Logistics","2026-06-28",6,0],
[159,"Suresh Shetty","Customer Support Executive","Customer Service","2026-04-04",3,0],
[160,"Mohan Yadav","Telecaller","Sales & Marketing","2026-02-20",7,0],
[161,"Sanjay Pandey","Telecaller","Sales & Marketing","2026-06-12",8,1],
[162,"Harpreet Chauhan","Customer Support Executive","Customer Service","2026-04-04",7,1],
[163,"Rehan Bhat","Backend Operations Executive","Operations","2026-02-07",7,0],
[164,"Arjun Joshi","Data Entry Operator","Operations","2026-07-14",7,0],
[165,"Ashok Agarwal","Graphic Designer","Creative","2026-06-17",7,0],
[166,"Lakshmi Malhotra","Office Administrator","Operations","2026-03-04",4,0],
[167,"Simran Sharma","Business Development Executive","Sales & Marketing","2026-02-27",7,0],
[168,"Karthik Verma","Telecaller","Sales & Marketing","2026-05-18",1,0],
[169,"Ashok Das","Content Writer","Creative","2026-03-10",2,1],
[170,"Ashok Khan","HR Executive","Human Resources","2026-06-17",2,0],
[171,"Aryan Chatterjee","Backend Operations Executive","Operations","2026-02-19",7,0],
[172,"Rohan Sheikh","Delivery Executive","Logistics","2026-04-02",4,0],
[173,"Vishal Verma","Content Writer","Creative","2026-03-08",7,0],
[174,"Chetan Khan","Customer Support Executive","Customer Service","2026-04-13",2,0],
[175,"Ananya Sharma","Data Entry Operator","Operations","2026-03-17",7,1],
[176,"Sanjay Mishra","Telecaller","Sales & Marketing","2026-06-08",1,0],
[177,"Ravi Bhatia","Backend Operations Executive","Operations","2026-01-08",6,0],
[178,"Rakesh Iyer","Content Writer","Creative","2026-04-03",7,0],
[179,"Sunita Sharma","Digital Marketing Executive","Sales & Marketing","2026-07-08",0,0],
[180,"Prakash Mukherjee","Data Entry Operator","Operations","2026-04-01",7,0],
[181,"Rajesh Naidu","Data Entry Operator","Operations","2026-03-16",4,1],
[182,"Karthik Verma","Data Entry Operator","Operations","2026-06-03",7,0],
[183,"Preeti Rao","Software Developer","Technology","2026-03-08",0,0],
[184,"Arjun Bose","Graphic Designer","Creative","2026-01-25",4,0],
[185,"Alok Pillai","Digital Marketing Executive","Sales & Marketing","2026-01-08",7,0],
[186,"Manpreet Menon","Warehouse Associate","Logistics","2026-02-26",6,0],
[187,"Neha Chatterjee","Receptionist","Operations","2026-04-27",4,0],
[188,"Rakesh Nair","Field Sales Executive","Sales & Marketing","2026-06-14",0,0],
[189,"Suresh Sharma","Office Administrator","Operations","2026-03-30",2,0],
[190,"Ravi Kapoor","Retail Sales Associate","Sales & Marketing","2026-02-02",1,0],
[191,"Deepika Bhat","Warehouse Associate","Logistics","2026-04-27",4,0],
[192,"Zoya Kumar","Customer Support Executive","Customer Service","2026-01-14",4,0],
[193,"Vikram Saxena","Business Development Executive","Sales & Marketing","2026-04-04",2,0],
[194,"Chetan Rao","Telecaller","Sales & Marketing","2026-04-28",3,0],
[195,"Ananya Menon","Accountant","Finance","2026-06-18",7,0],
[196,"Simran Bhat","HR Executive","Human Resources","2026-05-17",7,1],
[197,"Ananya Sheikh","Retail Sales Associate","Sales & Marketing","2026-05-18",2,0],
[198,"Neha Iyer","Data Entry Operator","Operations","2026-02-19",7,0],
[199,"Nisha Bose","Retail Sales Associate","Sales & Marketing","2026-05-01",7,0],
[200,"Shreya Singh","Backend Operations Executive","Operations","2026-06-20",7,0],
[201,"Rakesh Kumar","Data Entry Operator","Operations","2026-04-18",5,0],
[202,"Vikram Rao","Accountant","Finance","2026-02-03",0,0],
[203,"(missing)","Field Sales Executive","Sales & Marketing","2026-03-31",0,0],
[204,"Rohan Verma","Software Developer","Technology","2026-01-17",1,0],
[205,"Vishal Mishra","Accountant","Finance","2026-03-06",6,0],
[206,"Vidya Patel","Digital Marketing Executive","Sales & Marketing","2026-04-20",7,0],
[207,"Imran Chauhan","Receptionist","Operations","2026-01-15",0,0],
[208,"Arjun Gupta","Graphic Designer","Creative","2026-04-26",7,0],
[209,"Karthik Agarwal","Housekeeping Staff","Operations","2026-03-12",6,0],
[210,"Anitha Khan","Graphic Designer","Creative","2026-05-01",7,0],
[211,"Rakesh Reddy","HR Executive","Human Resources","2026-01-26",2,0],
[212,"Lakshmi Bhatia","Graphic Designer","Creative","2026-03-16",7,0],
[213,"Aditi Bhatia","Digital Marketing Executive","Sales & Marketing","2026-05-30",7,0],
[214,"Karthik Das","Field Sales Executive","Sales & Marketing","2026-04-07",4,0],
[215,"Lakshmi Sharma","Telecaller","Sales & Marketing","2026-02-18",7,0],
[216,"Geeta Das","Accountant","Finance","2026-06-18",1,0],
[217,"Vidya Chauhan","Warehouse Associate","Logistics","2026-06-11",6,0],
[218,"Harpreet Bhatia","Retail Sales Associate","Sales & Marketing","2026-06-02",0,0],
[219,"Jasleen Trivedi","Receptionist","Operations","2026-05-19",7,0],
[220,"(missing)","Delivery Executive","Logistics","2026-05-31",7,0],
[221,"Priya Agarwal","Software Developer","Technology","2026-01-18",2,0],
[222,"Naveen Gupta","Digital Marketing Executive","Sales & Marketing","2026-02-11",0,0],
[223,"Sneha Chauhan","Receptionist","Operations","2026-02-28",6,1],
[224,"Ayesha Trivedi","Accountant","Finance","2026-05-24",6,0],
[225,"Priya Joshi","Backend Operations Executive","Operations","2026-03-30",3,0],
[226,"Kavya Chandra","Office Administrator","Operations","2026-02-04",1,0],
[227,"Amit Rao","Housekeeping Staff","Operations","2026-05-04",5,0],
[228,"Suresh Kumar","Warehouse Associate","Logistics","2026-03-27",0,0],
[229,"Bhavna Bose","Warehouse Associate","Logistics","2026-01-12",0,1],
[230,"Rehan Gupta","Telecaller","Sales & Marketing","2026-05-25",4,1],
[231,"Swati Singh","Telecaller","Sales & Marketing","2026-06-16",7,0],
[232,"Anitha Sheikh","Customer Support Executive","Customer Service","2026-04-06",7,0],
[233,"Alok Mishra","Backend Operations Executive","Operations","2026-06-06",1,0],
[234,"Aryan Kumar","Customer Support Executive","Customer Service","2026-06-06",7,0],
[235,"Karthik Saxena","Field Sales Executive","Sales & Marketing","2026-06-30",7,0],
[236,"Rehan Agarwal","Software Developer","Technology","2026-07-02",2,0],
[237,"Lakshmi Kapoor","Delivery Executive","Logistics","2026-01-15",7,0],
[238,"Nikhil Bhat","Receptionist","Operations","2026-02-08",7,1],
[239,"Priya Chauhan","HR Executive","Human Resources","2026-04-13",7,0],
[240,"Ashok Das","Warehouse Associate","Logistics","2026-07-13",1,0],
[241,"Priya Kapoor","Warehouse Associate","Logistics","2026-05-10",7,0],
[242,"Anitha Bose","Retail Sales Associate","Sales & Marketing","2026-01-05",8,1],
[243,"Rehan Joshi","Housekeeping Staff","Operations","2026-06-21",5,1],
[244,"Priya Chauhan","Office Administrator","Operations","2026-06-10",2,0],
[245,"Gurpreet Singh","Telecaller","Sales & Marketing","2026-04-30",2,0],
[246,"Ananya Das","Office Administrator","Operations","2026-01-23",7,0],
[247,"Gurpreet Patel","Delivery Executive","Logistics","2026-07-12",2,0],
[248,"Alok Pandey","Backend Operations Executive","Operations","2026-01-11",7,0],
[249,"Vishal Sheikh","Graphic Designer","Creative","2026-04-14",7,1],
[250,"Priya Sheikh","Backend Operations Executive","Operations","2026-03-12",0,0],
[251,"Meera Iyer","Office Administrator","Operations","2026-06-10",1,0],
[252,"Harpreet Mukherjee","Customer Support Executive","Customer Service","2026-04-30",5,0],
[253,"Naveen Chandra","Content Writer","Creative","2026-02-24",4,0],
[254,"Nisha Agarwal","Telecaller","Sales & Marketing","2026-05-28",4,1],
[255,"Prakash Agarwal","Warehouse Associate","Logistics","2026-01-25",5,0],
[256,"Sanjay Sharma","Data Entry Operator","Operations","2026-03-18",5,0],
[257,"Simran Shetty","Delivery Executive","Logistics","2026-01-25",0,0],
[258,"Tanvi Bhat","Software Developer","Technology","2026-04-18",2,0],
[259,"Ritu Pillai","Housekeeping Staff","Operations","2026-02-05",2,0],
[260,"Ayesha Patel","Digital Marketing Executive","Sales & Marketing","2026-06-24",5,0],
[261,"Alok Singh","Warehouse Associate","Logistics","2026-07-11",7,0],
[262,"Radha Nair","Field Sales Executive","Sales & Marketing","2026-05-08",7,0],
[263,"Sunita Shetty","HR Executive","Human Resources","2026-04-18",7,0],
[264,"Anitha Chatterjee","Customer Support Executive","Customer Service","2026-05-29",1,0],
[265,"Sneha Saxena","Backend Operations Executive","Operations","2026-06-02",3,0],
[266,"Ayesha Gupta","Office Administrator","Operations","2026-04-20",1,0],
[267,"Vinod Verma","Customer Support Executive","Customer Service","2026-02-22",0,0],
[268,"Vidya Yadav","Housekeeping Staff","Operations","2026-05-27",7,0],
[269,"Imran Bose","Office Administrator","Operations","2026-05-14",3,0],
[270,"Vinod Singh","Data Entry Operator","Operations","2026-02-05",5,0],
[271,"Jasleen Gupta","Customer Support Executive","Customer Service","2026-06-28",1,0],
[272,"Sneha Khan","Data Entry Operator","Operations","2026-01-08",2,0],
[273,"Simran Iyer","Digital Marketing Executive","Sales & Marketing","2026-05-09",4,0],
[274,"Deepika Pandey","Receptionist","Operations","2026-05-19",3,0],
[275,"Gurpreet Iyer","Delivery Executive","Logistics","2026-01-16",7,0],
[276,"Simran Reddy","HR Executive","Human Resources","2026-05-18",3,1],
[277,"Manoj Malhotra","Retail Sales Associate","Sales & Marketing","2026-06-10",0,0],
[278,"Suresh Patel","Backend Operations Executive","Operations","2026-03-11",2,1],
[279,"Alok Desai","HR Executive","Human Resources","2026-07-14",0,0],
[280,"Nisha K Kapoor","Software Developer","Technology","2026-04-05",3,1],
[281,"Rehan Mukherjee","Content Writer","Creative","2026-03-20",0,0],
[282,"Anitha Singh","Digital Marketing Executive","Sales & Marketing","2026-02-18",7,0],
[283,"Rohan Kapoor","Accountant","Finance","2026-05-29",0,0],
[284,"Tanvi Kulkarni","Retail Sales Associate","Sales & Marketing","2026-07-15",7,0],
[285,"Ananya Trivedi","Delivery Executive","Logistics","2026-04-23",7,0],
[286,"Manoj Bhat","Retail Sales Associate","Sales & Marketing","2026-05-06",1,0],
[287,"Nikhil Bhat","Accountant","Finance","2026-07-04",7,1],
[288,"Sunita Kumar","Receptionist","Operations","2026-07-11",8,0],
[289,"Ritu Bhat","Retail Sales Associate","Sales & Marketing","2026-06-04",7,0],
[290,"Aditi Yadav","Housekeeping Staff","Operations","2026-01-30",5,1],
[291,"Deepika Shetty","Customer Support Executive","Customer Service","2026-02-13",0,1],
[292,"Naveen Kumar","Software Developer","Technology","2026-06-11",7,1],
[293,"Harpreet Joshi","Software Developer","Technology","2026-02-14",0,0],
[294,"Yash Chandra","Digital Marketing Executive","Sales & Marketing","2026-06-21",0,0],
[295,"Sunita Mukherjee","Retail Sales Associate","Sales & Marketing","2026-01-07",7,0],
[296,"Farhan Sheikh","Receptionist","Operations","2026-05-07",2,0],
[297,"Rajesh Shetty","Housekeeping Staff","Operations","2026-01-13",2,0],
[298,"Neha Bose","Telecaller","Sales & Marketing","2026-06-06",8,0],
[299,"Simran Malhotra","Digital Marketing Executive","Sales & Marketing","2026-04-20",0,0],
[300,"Ravi Malhotra","Backend Operations Executive","Operations","2026-01-13",5,0],
[301,"Ritu Sheikh","Graphic Designer","Creative","2026-06-08",1,0],
[302,"Neha Chatterjee","Office Administrator","Operations","2026-05-16",0,0],
[303,"Swati Trivedi","Software Developer","Technology","2026-04-17",7,0],
[304,"Harpreet Verma","Content Writer","Creative","2026-03-10",7,0],
[305,"Chetan Patel","HR Executive","Human Resources","2026-05-06",2,0],
[306,"Rehan Gupta","Telecaller","Sales & Marketing","2026-06-01",4,1],
[307,"Aryan Sharma","Housekeeping Staff","Operations","2026-05-21",7,1],
[308,"Vidya Das","Graphic Designer","Creative","2026-05-04",7,0],
[309,"Pooja Chandra","Software Developer","Technology","2026-06-21",7,0],
[310,"Kiran Desai","Warehouse Associate","Logistics","2026-01-21",2,0],
[311,"Rakesh Agarwal","Warehouse Associate","Logistics","2026-01-23",4,0],
[312,"Simran Bhat","HR Executive","Human Resources","2026-05-12",7,1],
[313,"Aditi Kapoor","Digital Marketing Executive","Sales & Marketing","2026-04-13",0,0],
[314,"Rohan Malhotra","Digital Marketing Executive","Sales & Marketing","2026-07-12",8,1],
[315,"Anitha Chatterjee","Delivery Executive","Logistics","2026-05-16",4,0],
[316,"Sunita Yadav","Telecaller","Sales & Marketing","2026-05-29",0,0],
[317,"M. Bhat","Software Developer","Technology","2026-03-01",1,1],
[318,"Divya Bhatia","Digital Marketing Executive","Sales & Marketing","2026-03-15",0,0],
[319,"Naveen Kumar","Customer Support Executive","Customer Service","2026-02-06",8,0],
[320,"Kiran Desai","Housekeeping Staff","Operations","2026-05-20",4,0],
[321,"Naveen Chatterjee","HR Executive","Human Resources","2026-04-24",7,0],
[322,"Rehan Singh","Accountant","Finance","2026-02-12",7,0],
[323,"Meera Rao","Digital Marketing Executive","Sales & Marketing","2026-04-29",6,0],
[324,"Karthik Pandey","Field Sales Executive","Sales & Marketing","2026-01-12",0,0],
[325,"Farhan Chauhan","Customer Support Executive","Customer Service","2026-01-05",4,0],
[326,"Rehan Joshi","Graphic Designer","Creative","2026-03-07",2,1],
[327,"Geeta Pandey","Data Entry Operator","Operations","2026-05-07",7,0],
[328,"Kritika Bhat","Housekeeping Staff","Operations","2026-03-28",1,0],
[329,"Chetan Das","Retail Sales Associate","Sales & Marketing","2026-04-16",7,0],
[330,"Suresh Kumar","Housekeeping Staff","Operations","2026-06-28",4,0],
[331,"Nisha Mukherjee","Retail Sales Associate","Sales & Marketing","2026-05-13",0,0],
[332,"Kavya Kulkarni","Graphic Designer","Creative","2026-06-08",1,0],
[333,"Yash Trivedi","Retail Sales Associate","Sales & Marketing","2026-05-31",0,0],
[334,"Prakash Chauhan","Warehouse Associate","Logistics","2026-06-13",1,0],
[335,"Manpreet Kapoor","Digital Marketing Executive","Sales & Marketing","2026-05-07",4,0],
[336,"Ashok Joshi","Content Writer","Creative","2026-02-21",5,0],
[337,"Vidya Iyer","Graphic Designer","Creative","2026-03-20",1,0],
[338,"Deepika Singh","Receptionist","Operations","2026-05-19",7,0],
[339,"Prakash Trivedi","Data Entry Operator","Operations","2026-03-17",3,0],
[340,"Nikhil Malhotra","HR Executive","Human Resources","2026-05-17",7,0],
[341,"Kavya Sharma","Delivery Executive","Logistics","2026-01-07",7,0],
[342,"Prakash Chandra","Warehouse Associate","Logistics","2026-03-12",7,0],
[343,"Rohan Mukherjee","Warehouse Associate","Logistics","2026-06-27",4,0],
[344,"Kiran Kumar","Accountant","Finance","2026-04-30",5,0],
[345,"Geeta Kulkarni","Customer Support Executive","Customer Service","2026-04-15",7,0],
[346,"Deepika Bose","Graphic Designer","Creative","2026-02-15",6,1],
[347,"Ganesh Naidu","Telecaller","Sales & Marketing","2026-01-30",4,0],
[348,"Ravi Singh","Warehouse Associate","Logistics","2026-03-15",7,0],
[349,"Ayesha Yadav","Data Entry Operator","Operations","2026-03-13",7,1],
[350,"Bhavna Bose","Content Writer","Creative","2026-06-06",7,0],
[351,"Anitha Bhatia","Data Entry Operator","Operations","2026-04-03",7,0],
[352,"Lakshmi Reddy","Accountant","Finance","2026-02-16",2,1],
[353,"Suresh Pillai","Receptionist","Operations","2026-06-01",7,0],
[354,"Karthik Kulkarni","Graphic Designer","Creative","2026-03-19",7,0],
[355,"Rajesh Chatterjee","Content Writer","Creative","2026-03-16",0,0],
[356,"Sanjay Joshi","Accountant","Finance","2026-05-05",7,0],
[357,"Arjun Bose","Business Development Executive","Sales & Marketing","2026-01-10",4,0],
[358,"Ashok Rao","HR Executive","Human Resources","2026-04-18",1,1],
[359,"Vinod Kulkarni","Software Developer","Technology","2026-01-14",7,0],
[360,"Vikram Menon","Backend Operations Executive","Operations","2026-07-02",0,0],
[361,"Radha Rao","Business Development Executive","Sales & Marketing","2026-05-25",7,1],
[362,"Vinod Patel","Backend Operations Executive","Operations","2026-05-04",1,0],
[363,"Priya Pillai","Customer Support Executive","Customer Service","2026-05-14",7,0],
[364,"Rakesh Mukherjee","Receptionist","Operations","2026-07-09",7,0],
[365,"Vishal Pandey","Business Development Executive","Sales & Marketing","2026-07-15",7,0],
[366,"Geeta Patel","Content Writer","Creative","2026-07-06",0,0],
[367,"Jasleen Naidu","HR Executive","Human Resources","2026-03-20",8,0],
[368,"Meera Malhotra","Graphic Designer","Creative","2026-05-23",7,0],
[369,"Imran Menon","Graphic Designer","Creative","2026-07-10",7,1],
[370,"Tanvi Mukherjee","Customer Support Executive","Customer Service","2026-05-20",2,0],
[371,"Rahul Agarwal","Field Sales Executive","Sales & Marketing","2026-07-07",1,1],
[372,"Geeta Iyer","Software Developer","Technology","2026-05-12",0,0],
[373,"Ashok Naidu","Graphic Designer","Creative","2026-03-12",7,0],
[374,"Rohan Kumar","Graphic Designer","Creative","2026-06-04",1,0],
[375,"Vinod Kapoor","Field Sales Executive","Sales & Marketing","2026-03-27",0,0],
[376,"Jasleen Kapoor","Business Development Executive","Sales & Marketing","2026-01-14",0,0],
[377,"Suresh Joshi","Field Sales Executive","Sales & Marketing","2026-02-09",5,0],
[378,"Nisha Kulkarni","Data Entry Operator","Operations","2026-01-24",7,0],
[379,"Suresh Sharma","Telecaller","Sales & Marketing","2026-03-26",0,1],
[380,"Vinod Shetty","HR Executive","Human Resources","2026-06-10",7,1],
[381,"Kavya Nair","Delivery Executive","Logistics","2026-05-01",3,0],
[382,"Ganesh Das","Field Sales Executive","Sales & Marketing","2026-05-18",8,0],
[383,"Ananya Sharma","Accountant","Finance","2026-03-03",4,0],
[384,"Naveen Saxena","Backend Operations Executive","Operations","2026-07-13",7,1],
[385,"Simran Yadav","Digital Marketing Executive","Sales & Marketing","2026-04-07",2,0],
[386,"Ashok Desai","Accountant","Finance","2026-06-19",0,0],
[387,"Mohan Patel","Data Entry Operator","Operations","2026-03-04",3,1],
[388,"N. Agarwal","Digital Marketing Executive","Sales & Marketing","2026-04-15",7,1],
[389,"Yash Trivedi","Retail Sales Associate","Sales & Marketing","2026-01-10",7,1],
[390,"Karthik Reddy","Business Development Executive","Sales & Marketing","2026-05-23",5,0],
[391,"Manpreet Malhotra","Content Writer","Creative","2026-06-03",2,0],
[392,"Priya Shetty","Business Development Executive","Sales & Marketing","2026-04-22",7,0],
[393,"Deepika Chatterjee","Backend Operations Executive","Operations","2026-03-27",2,0],
[394,"Aryan Patel","Content Writer","Creative","2026-05-18",4,0],
[395,"Radha Shetty","Business Development Executive","Sales & Marketing","2026-03-12",2,0],
[396,"Anitha Kumar","Warehouse Associate","Logistics","2026-01-15",6,0],
[397,"Chetan Rao","Software Developer","Technology","2026-05-06",2,0],
[398,"Sunita Sheikh","Field Sales Executive","Sales & Marketing","2026-04-24",7,0],
[399,"Vishal Sheikh","Software Developer","Technology","2026-04-13",8,1],
[400,"Ashok Rao","HR Executive","Human Resources","2026-04-21",1,1],
[401,"Priya Patel","Customer Support Executive","Customer Service","2026-05-10",1,0],
[402,"Geeta Mukherjee","Digital Marketing Executive","Sales & Marketing","2026-04-29",0,0],
[403,"Mohan Bose","Telecaller","Sales & Marketing","2026-02-15",3,0],
[404,"Manoj Mishra","Backend Operations Executive","Operations","2026-06-30",1,0],
[405,"Manoj Chauhan","Retail Sales Associate","Sales & Marketing","2026-01-22",2,1],
[406,"Ravi Trivedi","Warehouse Associate","Logistics","2026-05-24",2,0],
[407,"Sanjay Kulkarni","Delivery Executive","Logistics","2026-07-03",1,0],
[408,"Aryan Trivedi","Data Entry Operator","Operations","2026-02-01",7,0],
[409,"Bhavna Gupta","Graphic Designer","Creative","2026-06-27",7,0],
[410,"Ananya Patel","Warehouse Associate","Logistics","2026-02-18",0,0],
[411,"Radha Rao","Business Development Executive","Sales & Marketing","2026-05-24",7,1],
[412,"Swati Nair","Office Administrator","Operations","2026-06-05",7,0],
[413,"Anitha Iyer","Field Sales Executive","Sales & Marketing","2026-07-15",3,0],
[414,"Nisha Kapoor","Software Developer","Technology","2026-03-16",0,1],
[415,"Yash Rao","Receptionist","Operations","2026-03-13",2,0],
[416,"Arjun Pillai","Graphic Designer","Creative","2026-03-29",8,0],
[417,"Sneha Bhatia","Digital Marketing Executive","Sales & Marketing","2026-05-11",7,0],
[418,"Radha Chandra","Software Developer","Technology","2026-07-10",2,0],
[419,"Vishal Nair","Digital Marketing Executive","Sales & Marketing","2026-07-01",0,0],
[420,"Ayesha Khan","Content Writer","Creative","2026-02-18",0,0],
[421,"Gurpreet Kapoor","Telecaller","Sales & Marketing","2026-06-10",7,0],
[422,"Kritika Agarwal","Receptionist","Operations","2026-01-24",3,0],
[423,"Karthik Chatterjee","Accountant","Finance","2026-01-21",2,0],
[424,"Ashok Bose","Housekeeping Staff","Operations","2026-06-28",7,0],
[425,"Deepika Mishra","Retail Sales Associate","Sales & Marketing","2026-03-24",4,0],
[426,"Anitha Trivedi","HR Executive","Human Resources","2026-02-01",4,1],
[427,"Lakshmi Rao","Content Writer","Creative","2026-02-02",4,0],
[428,"Rakesh Pillai","Digital Marketing Executive","Sales & Marketing","2026-06-18",4,0],
[429,"Mohan Bhatia","Delivery Executive","Logistics","2026-05-19",7,0],
[430,"Kiran Saxena","Content Writer","Creative","2026-03-01",0,0],
[431,"Ritu Gupta","Retail Sales Associate","Sales & Marketing","2026-03-23",4,0],
[432,"Prakash Malhotra","Backend Operations Executive","Operations","2026-05-11",0,0],
[433,"Mohan Khan","Field Sales Executive","Sales & Marketing","2026-03-15",7,0],
[434,"Pooja Sharma","Office Administrator","Operations","2026-02-20",4,0],
[435,"Bhavna Kumar","Data Entry Operator","Operations","2026-03-10",1,0],
[436,"Prakash Bhatia","Receptionist","Operations","2026-05-25",5,0],
[437,"Mohan Chandra","Digital Marketing Executive","Sales & Marketing","2026-03-19",7,0],
[438,"Anitha Kapoor","Accountant","Finance","2026-03-10",0,0],
[439,"Shreya Desai","Graphic Designer","Creative","2026-05-03",7,0],
[440,"Ritu Mishra","Backend Operations Executive","Operations","2026-02-04",2,0],
[441,"Harpreet Rao","Receptionist","Operations","2026-06-20",2,0],
[442,"Priya Bhatia","Field Sales Executive","Sales & Marketing","2026-03-06",0,0],
[443,"Jasleen Bhatia","Content Writer","Creative","2026-04-15",1,0],
[444,"Rohan Yadav","Graphic Designer","Creative","2026-05-21",4,0],
[445,"Radha Bhat","Backend Operations Executive","Operations","2026-05-21",0,0],
[446,"Yash Khan","Data Entry Operator","Operations","2026-02-06",2,0],
[447,"Gurpreet Verma","Graphic Designer","Creative","2026-05-20",7,0],
[448,"Priya Saxena","Business Development Executive","Sales & Marketing","2026-01-12",0,0],
[449,"Rakesh Patel","Backend Operations Executive","Operations","2026-01-08",7,0],
[450,"Aryan Das","Software Developer","Technology","2026-01-20",7,1],
[451,"Kiran Khan","Delivery Executive","Logistics","2026-03-24",1,0],
[452,"Suresh Chandra","Graphic Designer","Creative","2026-07-02",7,0],
[453,"Anitha Chandra","Backend Operations Executive","Operations","2026-02-01",0,0],
[454,"Arjun Iyer","Data Entry Operator","Operations","2026-02-22",7,0],
[455,"Suresh Chauhan","Graphic Designer","Creative","2026-07-04",7,0],
[456,"Bhavna Trivedi","Data Entry Operator","Operations","2026-03-27",2,0],
[457,"Nisha Saxena","Telecaller","Sales & Marketing","2026-04-30",7,0],
[458,"Ritu Bhatia","Telecaller","Sales & Marketing","2026-05-18",0,0],
[459,"Tanvi Khan","Office Administrator","Operations","2026-06-25",7,0],
[460,"Deepika Shetty","Customer Support Executive","Customer Service","2026-02-04",0,1],
[461,"Pooja Kumar","Field Sales Executive","Sales & Marketing","2026-06-14",1,0],
[462,"Ganesh Patel","Delivery Executive","Logistics","2026-04-01",7,0],
[463,"Chetan Pillai","Backend Operations Executive","Operations","2026-06-23",7,1],
[464,"Vidya Chandra","Delivery Executive","Logistics","2026-06-17",1,0],
[465,"Ayesha Bhat","Content Writer","Creative","2026-01-18",1,0],
[466,"Manoj Bhatia","Backend Operations Executive","Operations","2026-01-07",7,0],
[467,"Priya Nair","Field Sales Executive","Sales & Marketing","2026-05-22",2,0],
[468,"Prakash Iyer","Content Writer","Creative","2026-02-04",1,0],
[469,"Harpreet Naidu","Content Writer","Creative","2026-04-09",7,0],
[470,"Anitha Gupta","Accountant","Finance","2026-04-06",7,0],
[471,"Rajesh Sheikh","Software Developer","Technology","2026-01-25",3,0],
[472,"Suresh Patel","Backend Operations Executive","Operations","2026-03-16",2,1],
[473,"Mohan Bhat","Software Developer","Technology","2026-02-19",7,1],
[474,"Rakesh Kumar","Customer Support Executive","Customer Service","2026-01-15",7,0],
[475,"Suresh Mishra","Delivery Executive","Logistics","2026-03-08",7,0],
[476,"Ananya Sheikh","Backend Operations Executive","Operations","2026-02-05",0,0],
[477,"Ravi Kapoor","Business Development Executive","Sales & Marketing","2026-06-29",0,0],
[478,"Vidya Menon","Accountant","Finance","2026-07-01",2,0],
[479,"Prakash Kulkarni","Receptionist","Operations","2026-01-12",0,0],
[480,"Rehan Singh","HR Executive","Human Resources","2026-06-19",0,1],
[481,"Bhavna Pillai","Content Writer","Creative","2026-04-05",5,0],
[482,"Alok Das","Delivery Executive","Logistics","2026-02-07",0,0],
[483,"Neha Bhatia","Office Administrator","Operations","2026-05-30",7,1],
[484,"Ashok Gupta","Graphic Designer","Creative","2026-04-21",7,0],
[485,"Jasleen Saxena","Office Administrator","Operations","2026-05-22",5,0],
[486,"Geeta Bhat","Retail Sales Associate","Sales & Marketing","2026-03-09",7,0],
[487,"Ananya Agarwal","Field Sales Executive","Sales & Marketing","2026-02-09",4,1],
[488,"Vidya Rao","Housekeeping Staff","Operations","2026-01-28",7,0],
[489,"Preeti Agarwal","Accountant","Finance","2026-05-28",7,0],
[490,"Lakshmi Rao","Accountant","Finance","2026-06-19",0,0],
[491,"Imran Naidu","Backend Operations Executive","Operations","2026-02-11",0,0],
[492,"Lakshmi Joshi","Content Writer","Creative","2026-04-18",4,0],
[493,"Amit Pandey","Content Writer","Creative","2026-02-21",7,0],
[494,"Preeti Iyer","Office Administrator","Operations","2026-06-25",0,1],
[495,"Gurpreet Das","Delivery Executive","Logistics","2026-03-03",2,0],
[496,"Simran Das","Receptionist","Operations","2026-02-20",4,0],
[497,"Yash Patel","Retail Sales Associate","Sales & Marketing","2026-01-28",7,0],
[498,"Yash Pillai","HR Executive","Human Resources","2026-06-11",0,0],
[499,"Rohan Bhatia","Office Administrator","Operations","2026-04-02",3,0],
[500,"Vidya Khan","Business Development Executive","Sales & Marketing","2026-02-01",0,0],
[501,"Jasleen Bose","Warehouse Associate","Logistics","2026-01-13",7,0],
[502,"Manpreet Agarwal","Housekeeping Staff","Operations","2026-04-25",0,0],
[503,"Rohan Gupta","Content Writer","Creative","2026-03-22",7,0],
[504,"Ravi Sheikh","Business Development Executive","Sales & Marketing","2026-06-09",6,0],
[505,"Jasleen Bhat","HR Executive","Human Resources","2026-01-19",7,0],
[506,"Anitha Bose","Field Sales Executive","Sales & Marketing","2026-02-08",0,1],
[507,"Farhan Chandra","Digital Marketing Executive","Sales & Marketing","2026-05-27",6,0],
[508,"Vikram Iyer","Backend Operations Executive","Operations","2026-06-17",7,0],
[509,"Shreya Pandey","HR Executive","Human Resources","2026-03-27",7,0],
[510,"Shreya Trivedi","HR Executive","Human Resources","2026-06-08",7,0],
[511,"Arjun Shetty","Warehouse Associate","Logistics","2026-05-27",7,0],
[512,"Ganesh Menon","Housekeeping Staff","Operations","2026-06-08",1,0],
[513,"Nikhil Menon","Business Development Executive","Sales & Marketing","2026-02-04",7,0],
[514,"Deepika Bose","Business Development Executive","Sales & Marketing","2026-02-27",4,0],
[515,"Pooja Desai","Business Development Executive","Sales & Marketing","2026-07-14",0,1],
[516,"Harpreet Pandey","HR Executive","Human Resources","2026-02-18",7,0],
[517,"Ravi Kumar","Graphic Designer","Creative","2026-05-08",2,1],
[518,"Rajesh Mishra","Content Writer","Creative","2026-02-28",5,0],
[519,"Lakshmi Chauhan","Retail Sales Associate","Sales & Marketing","2026-07-07",7,0],
[520,"Sneha Pillai","Accountant","Finance","2026-04-16",0,0],
[521,"Lakshmi Sharma","Accountant","Finance","2026-06-14",7,0],
[522,"Nikhil Rao","Digital Marketing Executive","Sales & Marketing","2026-03-15",0,0],
[523,"Rajesh Mukherjee","Software Developer","Technology","2026-06-18",4,0],
[524,"Zoya Bose","Content Writer","Creative","2026-06-07",0,0],
[525,"Aryan Chandra","Software Developer","Technology","2026-01-18",2,0],
[526,"Vikram Iyer","Receptionist","Operations","2026-01-15",3,1],
[527,"Nisha Malhotra","Backend Operations Executive","Operations","2026-03-25",7,0],
[528,"Rehan Verma","Business Development Executive","Sales & Marketing","2026-05-03",7,0],
[529,"Ashok K Das","Content Writer","Creative","2026-03-26",7,1],
[530,"Ananya Malhotra","Customer Support Executive","Customer Service","2026-02-27",7,0],
[531,"Shreya Reddy","Graphic Designer","Creative","2026-05-10",7,0],
[532,"Rohan Khan","Office Administrator","Operations","2026-03-03",6,0],
[533,"Neha Kulkarni","Warehouse Associate","Logistics","2026-05-23",7,0],
[534,"Bhavna Kumar","Software Developer","Technology","2026-04-11",7,0],
[535,"Aditi Menon","Software Developer","Technology","2026-03-23",0,0],
[536,"Harpreet Kulkarni","Field Sales Executive","Sales & Marketing","2026-03-24",7,0],
[537,"Rakesh Bose","Backend Operations Executive","Operations","2026-06-01",7,0],
[538,"Zoya Khan","Data Entry Operator","Operations","2026-02-13",6,1],
[539,"Mohan Kulkarni","Data Entry Operator","Operations","2026-03-19",7,0],
[540,"Tanvi Kapoor","Business Development Executive","Sales & Marketing","2026-05-28",7,0],
[541,"Vishal Kapoor","Graphic Designer","Creative","2026-06-30",0,0],
[542,"Geeta Gupta","Graphic Designer","Creative","2026-01-17",0,1],
[543,"Meera Kulkarni","Delivery Executive","Logistics","2026-05-27",0,0],
[544,"Rakesh Desai","Warehouse Associate","Logistics","2026-07-12",5,0],
[545,"Rohan Pandey","Housekeeping Staff","Operations","2026-05-18",7,0],
[546,"Nikhil Joshii","Software Developer","Technology","2026-02-01",8,1],
[547,"Rakesh Agarwal","Housekeeping Staff","Operations","2026-03-24",2,0],
[548,"Farhan Verma","Receptionist","Operations","2026-06-25",0,0],
[549,"Deepika Nair","Customer Support Executive","Customer Service","2026-06-27",7,0],
[550,"Rajesh Yadav","Software Developer","Technology","2026-02-02",7,0],
[551,"Farhan Kulkarni","Office Administrator","Operations","2026-02-05",2,0],
[552,"Ritu Singh","Software Developer","Technology","2026-03-17",1,1],
[553,"Vishal Kumar","HR Executive","Human Resources","2026-07-03",0,0],
[554,"Harpreet Kulkarni","Delivery Executive","Logistics","2026-01-06",3,0],
[555,"Kiran Pillai","Customer Support Executive","Customer Service","2026-03-20",3,1],
[556,"Priya Chatterjee","Digital Marketing Executive","Sales & Marketing","2026-03-15",0,0],
[557,"Sanjay Mishra","Housekeeping Staff","Operations","2026-02-09",2,0],
[558,"Vikram Khan","Customer Support Executive","Customer Service","2026-06-02",7,0],
[559,"Ganesh Naidu","Telecaller","Sales & Marketing","2026-02-14",4,0],
[560,"Priya Malhotra","Graphic Designer","Creative","2026-04-15",0,0],
[561,"Karthik Verma","Receptionist","Operations","2026-05-15",7,0],
[562,"Vishal Gupta","Retail Sales Associate","Sales & Marketing","2026-05-28",7,0],
[563,"Bhavna Bhat","Content Writer","Creative","2026-04-04",0,0],
[564,"Kritika Verma","Telecaller","Sales & Marketing","2026-06-11",7,0],
[565,"Lakshmi Reddy","Accountant","Finance","2026-02-20",2,1],
[566,"Harpreet Iyer","Field Sales Executive","Sales & Marketing","2026-07-03",0,0],
[567,"Tanvi Agarwal","Retail Sales Associate","Sales & Marketing","2026-05-11",6,0],
[568,"Rehan Sharma","Customer Support Executive","Customer Service","2026-03-26",0,0],
[569,"Manoj Bhat","Data Entry Operator","Operations","2026-01-28",0,0],
[570,"Lakshmi Shetty","Receptionist","Operations","2026-05-17",4,0],
[571,"Vinod Shetty","HR Executive","Human Resources","2026-06-01",7,1],
[572,"Swati Chatterjee","HR Executive","Human Resources","2026-04-29",7,0],
[573,"Ayesha Rao","Data Entry Operator","Operations","2026-05-23",1,0],
[574,"Priya Kumar","Field Sales Executive","Sales & Marketing","2026-03-29",7,1],
[575,"Swati Das","Housekeeping Staff","Operations","2026-02-02",7,0],
[576,"Ritu Chandra","Content Writer","Creative","2026-06-08",7,0],
[577,"Naveen Saxena","Backend Operations Executive","Operations","2026-07-21",7,1],
[578,"Yash Gupta","Data Entry Operator","Operations","2026-05-28",7,0],
[579,"Imran Trivedi","Content Writer","Creative","2026-07-04",2,0],
[580,"Kavya Sharma","Data Entry Operator","Operations","2026-03-23",7,0],
[581,"Swati Desai","Delivery Executive","Logistics","2026-02-19",7,0],
[582,"Manoj Nair","Backend Operations Executive","Operations","2026-05-02",2,0],
[583,"Kritika Khan","Telecaller","Sales & Marketing","2026-01-23",1,0],
[584,"Manoj Menon","Backend Operations Executive","Operations","2026-04-15",0,0],
[585,"Anitha Bhat","Digital Marketing Executive","Sales & Marketing","2026-04-01",7,0],
[586,"Ashok Pandey","Telecaller","Sales & Marketing","2026-06-24",7,0],
[587,"Ganesh Kapoor","HR Executive","Human Resources","2026-04-09",2,0],
[588,"Rakesh Khan","Software Developer","Technology","2026-03-20",6,0],
[589,"Rahul Singh","Content Writer","Creative","2026-01-15",1,0],
[590,"Aryan Chatterjee","Data Entry Operator","Operations","2026-02-21",0,0],
[591,"Suresh Chandra","Telecaller","Sales & Marketing","2026-05-24",1,0],
[592,"Prakash Bose","Customer Support Executive","Customer Service","2026-03-04",0,0],
[593,"Vishal Yadav","Warehouse Associate","Logistics","2026-02-02",0,0],
[594,"Yash Menon","HR Executive","Human Resources","2026-03-09",2,0],
[595,"Ananya Reddy","Content Writer","Creative","2026-01-16",7,0],
[596,"Nisha Chandra","Receptionist","Operations","2026-06-27",0,0],
[597,"Gurpreet Mishra","Backend Operations Executive","Operations","2026-05-01",0,0],
[598,"Rakesh Menon","Graphic Designer","Creative","2026-05-05",4,0],
[599,"Jasleen Patel","Warehouse Associate","Logistics","2026-06-15",0,1],
[600,"Sanjay Reddy","Content Writer","Creative","2026-02-25",8,0]
];

const WEEKLY_TREND = [{w:"2026-01-11",c:19}, {w:"2026-01-18",c:30}, {w:"2026-01-25",c:20}, {w:"2026-02-01",c:14}, {w:"2026-02-08",c:24}, {w:"2026-02-15",c:17}, {w:"2026-02-22",c:25}, {w:"2026-03-01",c:15}, {w:"2026-03-08",c:18}, {w:"2026-03-15",c:25}, {w:"2026-03-22",c:26}, {w:"2026-03-29",c:28}, {w:"2026-04-05",c:20}, {w:"2026-04-12",c:17}, {w:"2026-04-19",c:22}, {w:"2026-04-26",c:14}, {w:"2026-05-03",c:23}, {w:"2026-05-10",c:26}, {w:"2026-05-17",c:21}, {w:"2026-05-24",c:33}, {w:"2026-05-31",c:26}, {w:"2026-06-07",c:21}, {w:"2026-06-14",c:24}, {w:"2026-06-21",c:22}, {w:"2026-06-28",c:18}, {w:"2026-07-05",c:21}, {w:"2026-07-12",c:19}, {w:"2026-07-19",c:11}, {w:"2026-07-26",c:1}];

const FUNNEL = [
  { stage: "Applied", reached: 600, pct: 100.0, conv: null },
  { stage: "Under Review", reached: 245, pct: 40.8, conv: 40.8 },
  { stage: "Shortlisted", reached: 191, pct: 31.8, conv: 78.0 },
  { stage: "Interview Scheduled", reached: 129, pct: 21.5, conv: 67.5 },
  { stage: "Interviewed", reached: 105, pct: 17.5, conv: 81.4 },
  { stage: "Offer Extended", reached: 50, pct: 8.3, conv: 47.6 },
  { stage: "Hired", reached: 25, pct: 4.2, conv: 50.0 },
];

const DEPARTMENTS = [
  { name: "Operations", value: 170 }, { name: "Sales & Marketing", value: 164 },
  { name: "Creative", value: 82 }, { name: "Logistics", value: 63 },
  { name: "Technology", value: 34 }, { name: "Human Resources", value: 34 },
  { name: "Customer Service", value: 29 }, { name: "Finance", value: 24 },
];

const STATUS_BREAKDOWN = [
  { name: "Rejected", value: 229 }, { name: "Applied", value: 110 },
  { name: "Shortlisted", value: 62 }, { name: "Interviewed", value: 55 },
  { name: "Under Review", value: 54 }, { name: "Offer Extended", value: 25 },
  { name: "Hired", value: 25 }, { name: "Interview Scheduled", value: 24 },
  { name: "Withdrawn", value: 16 },
];

const FINAL_RECORDS = CANDIDATES.filter((c) => c[6] === 1).map((c) => ({ id: c[0], name: c[1] === "(missing)" ? null : c[1] }));
// Reason strings for the review queue -- kept as a lookup so we don't duplicate free text across two data structures.
const REASONS = {
10:"Shares both email and phone with candidate(s) [515]",14:"Shares both email and phone with candidate(s) [276]",26:"Shares phone with candidate(s) [483]; email differs",
31:"Shares email with candidate(s) [112]; phone differs",37:"Shares phone with candidate(s) [546]; email differs",43:"Shares phone with candidate(s) [223]; email differs",
45:"Shares both email and phone with candidate(s) [314]",65:"Shares both email and phone with candidate(s) [110]",72:"Shares both email and phone with candidate(s) [487]",
73:"Shares email with candidate(s) [280, 414]; phone differs",107:"Shares both email and phone with candidate(s) [463]",110:"Shares both email and phone with candidate(s) [65]",
112:"Shares email with candidate(s) [31]; phone differs",114:"Shares phone with candidate(s) [388]; email differs",133:"Shares both email and phone with candidate(s) [349]",
144:"Shares email with candidate(s) [405]; phone differs",146:"Shares both email and phone with candidate(s) [229]",151:"Shares phone with candidate(s) [542]; email differs",
161:"Shares email with candidate(s) [369]; phone differs",162:"Shares email with candidate(s) [379]; phone differs",169:"Shares both email and phone with candidate(s) [529]",
175:"Shares email with candidate(s) [517]; phone differs",181:"Shares phone with candidate(s) [426]; email differs",196:"Shares both email and phone with candidate(s) [312]",
223:"Shares phone with candidate(s) [43]; email differs",229:"Shares both email and phone with candidate(s) [146]",230:"Shares both email and phone with candidate(s) [306]",
238:"Shares email with candidate(s) [287]; phone differs",242:"Shares email with candidate(s) [346]; phone differs",243:"Shares email with candidate(s) [326]; phone differs",
249:"Shares email with candidate(s) [399]; phone differs",254:"Shares email with candidate(s) [388]; phone differs",276:"Shares both email and phone with candidate(s) [14]",
278:"Shares both email and phone with candidate(s) [472]",280:"Shares email with candidate(s) [73, 414]; phone differs",287:"Shares email with candidate(s) [238]; phone differs",
290:"Shares email with candidate(s) [506]; phone differs",291:"Shares email with candidate(s) [460]; phone differs",292:"Shares phone with candidate(s) [389]; email differs",
306:"Shares both email and phone with candidate(s) [230]",307:"Shares email with candidate(s) [526]; phone differs",312:"Shares both email and phone with candidate(s) [196]",
314:"Shares both email and phone with candidate(s) [45]",317:"Shares phone with candidate(s) [473]; email differs",326:"Shares email with candidate(s) [243]; phone differs",
346:"Shares email with candidate(s) [242]; phone differs",349:"Shares both email and phone with candidate(s) [133]",352:"Shares both email and phone with candidate(s) [565]",
358:"Shares both email and phone with candidate(s) [400]",361:"Shares both email and phone with candidate(s) [411]",369:"Shares email with candidate(s) [161]; phone differs",
371:"Shares email with candidate(s) [387]; phone differs",379:"Shares email with candidate(s) [162]; phone differs",380:"Shares both email and phone with candidate(s) [571]",
384:"Shares both email and phone with candidate(s) [577]",387:"Shares email with candidate(s) [371]; phone differs",388:"Shares email with candidate(s) [254]; phone differs | Shares phone with candidate(s) [114]; email differs",
389:"Shares phone with candidate(s) [292]; email differs",399:"Shares email with candidate(s) [249]; phone differs",400:"Shares both email and phone with candidate(s) [358]",
405:"Shares email with candidate(s) [144]; phone differs",411:"Shares both email and phone with candidate(s) [361]",414:"Shares email with candidate(s) [73, 280]; phone differs",
426:"Shares phone with candidate(s) [181]; email differs",450:"Shares phone with candidate(s) [552]; email differs",460:"Shares email with candidate(s) [291]; phone differs",
463:"Shares both email and phone with candidate(s) [107]",472:"Shares both email and phone with candidate(s) [278]",473:"Shares phone with candidate(s) [317]; email differs",
480:"Shares phone with candidate(s) [555]; email differs",483:"Shares phone with candidate(s) [26]; email differs",487:"Shares both email and phone with candidate(s) [72]",
494:"Shares phone with candidate(s) [599]; email differs",506:"Shares email with candidate(s) [290]; phone differs",515:"Shares both email and phone with candidate(s) [10]",
517:"Shares email with candidate(s) [175]; phone differs",526:"Shares email with candidate(s) [307]; phone differs",529:"Shares both email and phone with candidate(s) [169]",
538:"Shares email with candidate(s) [574]; phone differs",542:"Shares phone with candidate(s) [151]; email differs",546:"Shares phone with candidate(s) [37]; email differs",
552:"Shares phone with candidate(s) [450]; email differs",555:"Shares phone with candidate(s) [480]; email differs",565:"Shares both email and phone with candidate(s) [352]",
571:"Shares both email and phone with candidate(s) [380]",574:"Shares email with candidate(s) [538]; phone differs",577:"Shares both email and phone with candidate(s) [384]",
599:"Shares phone with candidate(s) [494]; email differs",
};
const FLAG_CODES_LOOKUP = {}; // id -> array of codes; built at runtime from REASONS text (both-email-and-phone vs single)
Object.keys(REASONS).forEach((id) => {
  const r = REASONS[id];
  const codes = [];
  if (r.includes("both email and phone")) codes.push("repeated_application");
  else { if (r.includes("Shares email")) codes.push("duplicate_email"); if (r.includes("Shares phone")) codes.push("duplicate_phone"); }
  FLAG_CODES_LOOKUP[id] = codes;
});

const RULE_D_RECORDS = [
  { id: 3, name: "Divya Bhat", reason: "Name similarity 91/100 with candidate 318 ('Divya Bhatia')" },
  { id: 30, name: "Nikhil Bhatia", reason: "Name similarity 92/100 with candidate 238 ('Nikhil Bhat') | 92/100 with candidate 287 ('Nikhil Bhat')" },
  { id: 64, name: "Rohan Sharma", reason: "Name similarity 92/100 with candidate 568 ('Rehan Sharma')" },
  { id: 87, name: "Nisha Chatterjee", reason: "Name similarity 90/100 with candidate 187 ('Neha Chatterjee')" },
  { id: 99, name: "Rehan Kumar", reason: "Name similarity 91/100 with candidate 374 ('Rohan Kumar')" },
  { id: 160, name: "Mohan Yadav", reason: "Name similarity 91/100 with candidate 444 ('Rohan Yadav')" },
  { id: 187, name: "Neha Chatterjee", reason: "Name similarity 90/100 with candidate 87 ('Nisha Chatterjee')" },
  { id: 204, name: "Rohan Verma", reason: "Name similarity 91/100 with candidate 528 ('Rehan Verma')" },
  { id: 240, name: "Ashok Das", reason: "Name similarity 90/100 with candidate 529 ('Ashok K Das')" },
  { id: 281, name: "Rehan Mukherjee", reason: "Name similarity 93/100 with candidate 343 ('Rohan Mukherjee')" },
  { id: 286, name: "Manoj Bhat", reason: "Name similarity 91/100 with candidate 466 ('Manoj Bhatia')" },
  { id: 289, name: "Ritu Bhat", reason: "Name similarity 90/100 with candidate 458 ('Ritu Bhatia')" },
  { id: 302, name: "Neha Chatterjee", reason: "Name similarity 90/100 with candidate 87 ('Nisha Chatterjee')" },
  { id: 318, name: "Divya Bhatia", reason: "Name similarity 91/100 with candidate 3 ('Divya Bhat')" },
  { id: 343, name: "Rohan Mukherjee", reason: "Name similarity 93/100 with candidate 281 ('Rehan Mukherjee')" },
  { id: 351, name: "Anitha Bhatia", reason: "Name similarity 92/100 with candidate 585 ('Anitha Bhat')" },
  { id: 364, name: "Rakesh Mukherjee", reason: "Name similarity 94/100 with candidate 523 ('Rajesh Mukherjee')" },
  { id: 374, name: "Rohan Kumar", reason: "Name similarity 91/100 with candidate 99 ('Rehan Kumar')" },
  { id: 429, name: "Mohan Bhatia", reason: "Name similarity 91/100 with candidate 473 ('Mohan Bhat')" },
  { id: 433, name: "Mohan Khan", reason: "Name similarity 90/100 with candidate 532 ('Rohan Khan')" },
  { id: 443, name: "Jasleen Bhatia", reason: "Name similarity 92/100 with candidate 505 ('Jasleen Bhat')" },
  { id: 444, name: "Rohan Yadav", reason: "Name similarity 91/100 with candidate 160 ('Mohan Yadav')" },
  { id: 458, name: "Ritu Bhatia", reason: "Name similarity 90/100 with candidate 289 ('Ritu Bhat')" },
  { id: 466, name: "Manoj Bhatia", reason: "Name similarity 91/100 with candidate 286 ('Manoj Bhat')" },
  { id: 499, name: "Rohan Bhatia", reason: "Name similarity 92/100 with candidate 429 ('Mohan Bhatia')" },
  { id: 503, name: "Rohan Gupta", reason: "Name similarity 91/100 with candidate 230 ('Rehan Gupta')" },
  { id: 505, name: "Jasleen Bhat", reason: "Name similarity 92/100 with candidate 443 ('Jasleen Bhatia')" },
  { id: 523, name: "Rajesh Mukherjee", reason: "Name similarity 94/100 with candidate 364 ('Rakesh Mukherjee')" },
  { id: 528, name: "Rehan Verma", reason: "Name similarity 91/100 with candidate 204 ('Rohan Verma')" },
  { id: 532, name: "Rohan Khan", reason: "Name similarity 90/100 with candidate 433 ('Mohan Khan')" },
  { id: 568, name: "Rehan Sharma", reason: "Name similarity 92/100 with candidate 64 ('Rohan Sharma')" },
  { id: 569, name: "Manoj Bhat", reason: "Name similarity 91/100 with candidate 466 ('Manoj Bhatia')" },
  { id: 585, name: "Anitha Bhat", reason: "Name similarity 92/100 with candidate 351 ('Anitha Bhatia')" },
];

const COMPARISON = {
  off: { precision: 86.4, recall: 95.0, f1: 0.905, flagged: 88 },
  on: { precision: 62.8, recall: 95.0, f1: 0.756, flagged: 121 },
};

const KPIS = [
  { icon: Users, label: "Total Applications", value: "600", sub: "all records, Section 9 schema" },
  { icon: Target, label: "Shortlisted", value: "191", sub: "reached-or-beyond \u00b7 62 at stage now" },
  { icon: ChevronRight, label: "Interview Conversion", value: "17.5%", sub: "reached interview / total" },
  { icon: Award, label: "Selection Ratio", value: "4.17%", sub: "hired / total applications" },
  { icon: ShieldCheck, label: "Fraud Alerts", value: "88", sub: "14.7% \u00b7 flagged, not confirmed", tone: "amber" },
  { icon: AlertTriangle, label: "Detection F1", value: "0.905", sub: "precision 86.4% \u00b7 recall 95.0%", tone: "teal" },
];

const C = {
  bg: "#12151A", panel: "#1A1E25", panelAlt: "#20252D", border: "#2B313B", borderSoft: "#232830",
  text: "#EDEEF0", textDim: "#8B92A0", textFaint: "#5C6270",
  amber: "#D9A441", teal: "#4FB0A5", rose: "#C4634F", roseDim: "#5C3A32",
};

const STATUS_COLOR = (s) => (s === "Hired" || s === "Offer Extended" ? C.teal : s === "Rejected" || s === "Withdrawn" ? C.textFaint : C.amber);

// window.storage only exists inside Claude.ai's artifact environment. Running
// standalone (this file, via Vite), it's undefined -- fall back to
// localStorage so review-status persistence still works either way.
const storage = {
  async get(key) {
    if (typeof window !== "undefined" && window.storage?.get) return window.storage.get(key);
    const v = localStorage.getItem(key);
    return v ? { value: v } : null;
  },
  async set(key, value) {
    if (typeof window !== "undefined" && window.storage?.set) return window.storage.set(key, value);
    localStorage.setItem(key, value);
  },
};

function KpiCard({ icon: Icon, label, value, sub, tone }) {
  const accent = tone === "amber" ? C.amber : tone === "teal" ? C.teal : C.textDim;
  return (
    <div className="rounded-lg p-4 flex flex-col gap-2 min-w-0" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
      <div className="flex items-center justify-between">
        <span style={{ fontSize: "11px", color: C.textDim, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
        <Icon size={14} style={{ color: accent }} />
      </div>
      <div style={{ fontSize: "22px", fontWeight: 600, color: C.text, fontFamily: "'IBM Plex Mono', monospace" }}>{value}</div>
      <div style={{ fontSize: "11px", color: C.textFaint, lineHeight: 1.4 }}>{sub}</div>
    </div>
  );
}

function BarRow({ label, value, max, color, suffix = "" }) {
  const pct = (value / max) * 100;
  return (
    <div className="flex items-center gap-3 py-1.5">
      <div className="w-32 shrink-0 truncate text-right" style={{ fontSize: "12px", color: C.textDim }}>{label}</div>
      <div className="flex-1 h-5 rounded-sm overflow-hidden" style={{ backgroundColor: C.panelAlt }}>
        <div className="h-full rounded-sm transition-all duration-500 ease-out" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <div className="w-16 shrink-0" style={{ fontSize: "12px", color: C.text, fontFamily: "'IBM Plex Mono', monospace" }}>{value}{suffix}</div>
    </div>
  );
}

function StatusBadge({ status }) {
  const color = STATUS_COLOR(status);
  return (
    <span className="inline-block rounded px-1.5 py-0.5 whitespace-nowrap" style={{ fontSize: "10px", color, backgroundColor: color + "1A", border: `1px solid ${color}55` }}>
      {status}
    </span>
  );
}

function SidebarLink({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-left"
      style={{ backgroundColor: active ? C.panelAlt : "transparent", color: active ? C.text : C.textDim }}
    >
      <Icon size={15} style={{ color: active ? C.amber : C.textFaint, flexShrink: 0 }} />
      <span style={{ fontSize: "13px", fontWeight: active ? 600 : 400, flex: 1 }}>{label}</span>
      {badge != null && (
        <span className="rounded-full px-1.5" style={{ fontSize: "10px", backgroundColor: C.amber + "22", color: C.amber }}>{badge}</span>
      )}
    </button>
  );
}

// =============================================================================
// Section: Overview
// =============================================================================
function OverviewSection() {
  const funnelMax = FUNNEL[0].reached;
  const deptMax = Math.max(...DEPARTMENTS.map((d) => d.value));
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {KPIS.map((k) => <KpiCard key={k.label} {...k} />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 rounded-lg p-4" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
          <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "12px" }}>Recruitment funnel</h2>
          {FUNNEL.map((f) => (
            <div key={f.stage} className="mb-1">
              <BarRow label={f.stage} value={f.reached} max={funnelMax} color={C.teal} />
              {f.conv !== null && (
                <div className="pl-32" style={{ fontSize: "10px", marginTop: "-4px", marginBottom: "2px", color: C.textFaint }}>
                  &darr; {f.conv}% converted from previous stage
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="lg:col-span-2 rounded-lg p-4" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
          <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "12px" }}>Applications by department</h2>
          {DEPARTMENTS.map((d) => <BarRow key={d.name} label={d.name} value={d.value} max={deptMax} color={C.amber} />)}
          <p style={{ fontSize: "10px", color: C.textFaint, marginTop: "8px" }}>
            Tracks how many roles were grouped per department, not real per-role popularity (Phase 4).
          </p>
        </div>
      </div>
      <div className="rounded-lg p-4" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between mb-1">
          <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text }}>Weekly application volume</h2>
          <span style={{ fontSize: "10px", color: C.textFaint }}>Jan 5 &ndash; Jul 21, 2026</span>
        </div>
        <WeeklyChart />
      </div>
    </div>
  );
}

function WeeklyChart() {
  const max = Math.max(...WEEKLY_TREND.map((w) => w.c));
  return (
    <div className="flex items-end gap-1" style={{ height: "90px" }}>
      {WEEKLY_TREND.map((w) => (
        <div key={w.w} className="flex-1 rounded-t-sm transition-all duration-300" title={`${w.w}: ${w.c}`}
          style={{ height: `${Math.max((w.c / max) * 100, 3)}%`, backgroundColor: C.teal + "AA" }} />
      ))}
    </div>
  );
}

// =============================================================================
// Section: Candidates (browse all 600)
// =============================================================================
function CandidatesSection() {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const [page, setPage] = useState(0);
  const PER_PAGE = 20;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CANDIDATES.filter((c) => {
      if (q && !c[1].toLowerCase().includes(q) && !String(c[0]).includes(q)) return false;
      if (deptFilter !== "all" && c[3] !== deptFilter) return false;
      if (statusFilter !== "all" && STATUS_CODES[c[5]] !== statusFilter) return false;
      if (flaggedOnly && c[6] !== 1) return false;
      return true;
    });
  }, [search, deptFilter, statusFilter, flaggedOnly]);

  useEffect(() => { setPage(0); }, [search, deptFilter, statusFilter, flaggedOnly]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageRows = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <div className="rounded-lg p-4 flex flex-col" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <div className="relative flex-1" style={{ minWidth: "160px" }}>
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: C.textFaint }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or ID..."
            className="w-full pl-8 pr-3 py-1.5 rounded-md" style={{ fontSize: "12px", backgroundColor: C.panelAlt, border: `1px solid ${C.border}`, color: C.text }} />
        </div>
        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}
          className="px-2 py-1.5 rounded-md" style={{ fontSize: "12px", backgroundColor: C.panelAlt, border: `1px solid ${C.border}`, color: C.text }}>
          <option value="all">All departments</option>
          {DEPARTMENTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-2 py-1.5 rounded-md" style={{ fontSize: "12px", backgroundColor: C.panelAlt, border: `1px solid ${C.border}`, color: C.text }}>
          <option value="all">All statuses</option>
          {STATUS_CODES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button onClick={() => setFlaggedOnly((v) => !v)}
          className="px-2.5 py-1.5 rounded-md flex items-center gap-1.5"
          style={{ fontSize: "12px", backgroundColor: flaggedOnly ? C.amber + "22" : C.panelAlt, border: `1px solid ${flaggedOnly ? C.amber + "66" : C.border}`, color: flaggedOnly ? C.amber : C.textDim }}>
          <ShieldAlert size={12} /> Flagged only
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full" style={{ fontSize: "12px", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {["ID", "Name", "Job title", "Department", "Applied", "Status", ""].map((h) => (
                <th key={h} className="text-left py-1.5 px-2" style={{ color: C.textFaint, fontWeight: 500, fontSize: "10.5px", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((c) => (
              <tr key={c[0]} style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <td className="py-1.5 px-2" style={{ color: C.textFaint, fontFamily: "'IBM Plex Mono', monospace" }}>#{c[0]}</td>
                <td className="py-1.5 px-2" style={{ color: c[1] === "(missing)" ? C.textFaint : C.text }}>{c[1]}</td>
                <td className="py-1.5 px-2" style={{ color: C.textDim }}>{c[2]}</td>
                <td className="py-1.5 px-2" style={{ color: C.textDim }}>{c[3]}</td>
                <td className="py-1.5 px-2" style={{ color: C.textFaint, fontFamily: "'IBM Plex Mono', monospace" }}>{c[4]}</td>
                <td className="py-1.5 px-2"><StatusBadge status={STATUS_CODES[c[5]]} /></td>
                <td className="py-1.5 px-2">{c[6] === 1 && <ShieldAlert size={13} style={{ color: C.amber }} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between pt-3 mt-2" style={{ borderTop: `1px solid ${C.borderSoft}` }}>
        <span style={{ fontSize: "11px", color: C.textFaint }}>{filtered.length} of 600 applications &middot; page {page + 1} of {totalPages}</span>
        <div className="flex gap-1">
          <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}
            className="p-1.5 rounded" style={{ backgroundColor: C.panelAlt, opacity: page === 0 ? 0.4 : 1 }}>
            <ChevronLeft size={13} style={{ color: C.textDim }} />
          </button>
          <button onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}
            className="p-1.5 rounded" style={{ backgroundColor: C.panelAlt, opacity: page >= totalPages - 1 ? 0.4 : 1 }}>
            <ChevronRight size={13} style={{ color: C.textDim }} />
          </button>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// Section: Review Queue
// =============================================================================
function ReviewQueueSection() {
  const [ruleD, setRuleD] = useState(false);
  const [search, setSearch] = useState("");
  const [statuses, setStatuses] = useState({});

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const result = await storage.get("review-statuses");
        if (mounted && result?.value) setStatuses(JSON.parse(result.value));
      } catch (e) { /* not set yet */ }
    })();
    return () => { mounted = false; };
  }, []);

  const setStatus = useCallback((id, status) => {
    setStatuses((prev) => {
      const next = { ...prev, [id]: status };
      storage.set("review-statuses", JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const records = useMemo(() => {
    const base = FINAL_RECORDS.map((r) => ({ ...r, flags: FLAG_CODES_LOOKUP[r.id] || [], reason: REASONS[r.id] }));
    if (!ruleD) return base;
    return [...base, ...RULE_D_RECORDS.map((r) => ({ ...r, flags: ["inconsistent_profile"] }))];
  }, [ruleD]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return records;
    return records.filter((r) => (r.name || "").toLowerCase().includes(q) || String(r.id).includes(q));
  }, [records, search]);

  const stats = ruleD ? COMPARISON.on : COMPARISON.off;
  const reviewCounts = useMemo(() => {
    const c = { pending: 0, confirmed: 0, cleared: 0 };
    records.forEach((r) => { c[statuses[r.id] || "pending"]++; });
    return c;
  }, [records, statuses]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div className="lg:col-span-2 rounded-lg p-4 flex flex-col" style={{ backgroundColor: C.panel, border: `1px solid ${ruleD ? C.roseDim : C.border}` }}>
        <div className="flex items-center gap-2 mb-1">
          <FlaskConical size={14} style={{ color: ruleD ? C.rose : C.teal }} />
          <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text }}>Detection rule lab</h2>
        </div>
        <p style={{ fontSize: "11px", color: C.textFaint, marginBottom: "12px" }}>
          Rule D (fuzzy name-matching) was built, tested, and evidence said drop it. See for yourself.
        </p>
        <button onClick={() => setRuleD((v) => !v)} className="flex items-center justify-between rounded-md px-3 py-2.5 mb-3"
          style={{ backgroundColor: C.panelAlt, border: `1px solid ${ruleD ? C.rose : C.border}` }}>
          <span style={{ fontSize: "12px", fontWeight: 500, color: C.text }}>Include experimental Rule D</span>
          <span className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors" style={{ backgroundColor: ruleD ? C.rose : C.textFaint + "55" }}>
            <span className="inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform" style={{ transform: ruleD ? "translateX(20px)" : "translateX(4px)" }} />
          </span>
        </button>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[["Precision", `${stats.precision}%`], ["Recall", `${stats.recall}%`], ["F1", stats.f1]].map(([label, val]) => (
            <div key={label} className="rounded p-2 text-center" style={{ backgroundColor: C.panelAlt }}>
              <div style={{ fontSize: "10px", color: C.textFaint, textTransform: "uppercase" }}>{label}</div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: C.text, fontFamily: "'IBM Plex Mono', monospace" }}>{val}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: "11px", color: C.textFaint, lineHeight: 1.5 }}>
          {ruleD ? (
            <span><strong style={{ color: C.rose }}>121 flagged</strong>, up from 88. The extra 33 are <strong style={{ color: C.rose }}>all false positives</strong> &mdash; common Indian name variants coinciding across unrelated people.</span>
          ) : (
            <span>Shipped configuration. Every seeded near-duplicate case was already caught by exact email/phone matching.</span>
          )}
        </div>
      </div>

      <div className="lg:col-span-3 rounded-lg p-4 flex flex-col" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text }}>Review queue <span style={{ color: C.textFaint, fontWeight: 400 }}>&middot; {filtered.length} shown</span></h2>
          <div className="flex items-center gap-2" style={{ fontSize: "10px", color: C.textFaint }}>
            <span className="flex items-center gap-1"><Clock size={10} /> {reviewCounts.pending} pending</span>
            <span className="flex items-center gap-1"><CheckCircle2 size={10} style={{ color: C.rose }} /> {reviewCounts.confirmed} confirmed</span>
            <span className="flex items-center gap-1"><XCircle size={10} style={{ color: C.teal }} /> {reviewCounts.cleared} cleared</span>
          </div>
        </div>
        <div className="relative mb-2">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: C.textFaint }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or candidate ID..."
            className="w-full pl-8 pr-3 py-1.5 rounded-md" style={{ fontSize: "12px", backgroundColor: C.panelAlt, border: `1px solid ${C.border}`, color: C.text }} />
        </div>
        <div className="overflow-y-auto flex-1" style={{ maxHeight: "320px" }}>
          {filtered.map((r) => {
            const status = statuses[r.id] || "pending";
            return (
              <div key={r.id} className="py-2 flex items-start gap-2" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <div className="w-10 shrink-0 pt-0.5" style={{ fontSize: "11px", color: C.textFaint, fontFamily: "'IBM Plex Mono', monospace" }}>#{r.id}</div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize: "12px", fontWeight: 500, color: r.name ? C.text : C.textFaint }}>{r.name || "(name missing)"}</div>
                  <div className="flex flex-wrap mt-0.5">
                    {r.flags.map((f) => (
                      <span key={f} className="inline-block rounded px-1.5 py-0.5 mr-1 mb-1" style={{ fontSize: "10px", color: f === "inconsistent_profile" ? C.rose : C.amber, backgroundColor: (f === "inconsistent_profile" ? C.rose : C.amber) + "1A", border: `1px solid ${(f === "inconsistent_profile" ? C.rose : C.amber)}55` }}>
                        {f.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: "10.5px", color: C.textFaint, marginTop: "2px" }}>{r.reason}</div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => setStatus(r.id, "confirmed")} className="p-1 rounded" style={{ backgroundColor: status === "confirmed" ? C.rose + "33" : "transparent" }}>
                    <CheckCircle2 size={14} style={{ color: status === "confirmed" ? C.rose : C.textFaint }} />
                  </button>
                  <button onClick={() => setStatus(r.id, "cleared")} className="p-1 rounded" style={{ backgroundColor: status === "cleared" ? C.teal + "33" : "transparent" }}>
                    <XCircle size={14} style={{ color: status === "cleared" ? C.teal : C.textFaint }} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <p style={{ fontSize: "10px", color: C.textFaint, marginTop: "8px", paddingTop: "8px", borderTop: `1px solid ${C.borderSoft}` }}>
          Every record is <strong>flagged for review</strong> &mdash; never asserted as confirmed fraud. Choices persist in this browser.
        </p>
      </div>
    </div>
  );
}

// =============================================================================
// Section: Analytics
// =============================================================================
function AnalyticsSection() {
  const [tab, setTab] = useState("department");
  const deptMax = Math.max(...DEPARTMENTS.map((d) => d.value));
  const statusMax = Math.max(...STATUS_BREAKDOWN.map((d) => d.value));
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg p-4" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-1 mb-3">
          {["department", "status"].map((key) => (
            <button key={key} onClick={() => setTab(key)} className="px-2.5 py-1 rounded-full capitalize"
              style={{ fontSize: "11px", backgroundColor: tab === key ? C.amber + "22" : "transparent", color: tab === key ? C.amber : C.textFaint, border: `1px solid ${tab === key ? C.amber + "55" : "transparent"}` }}>
              {key === "department" ? "By department" : "By status"}
            </button>
          ))}
        </div>
        {tab === "department"
          ? DEPARTMENTS.map((d) => <BarRow key={d.name} label={d.name} value={d.value} max={deptMax} color={C.amber} />)
          : STATUS_BREAKDOWN.map((d) => <BarRow key={d.name} label={d.name} value={d.value} max={statusMax} color={C.textDim} />)}
      </div>
      <div className="rounded-lg p-4" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
        <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "8px" }}>Weekly application volume</h2>
        <WeeklyChart />
      </div>
      <div className="rounded-lg p-4" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
        <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "8px" }}>Statistical note (Phase 4)</h2>
        <p style={{ fontSize: "11.5px", color: C.textFaint, lineHeight: 1.6 }}>
          A chi-squared test of department vs. outcome (collapsed to 4 funnel stages) returned p&nbsp;=&nbsp;0.419
          &mdash; no significant association, though the smallest departments (Finance: 24 applications) don't
          have enough volume for a fully reliable read either way. Reported as underpowered, not as a confirmed
          "no effect" &mdash; the honest distinction, not the convenient one.
        </p>
      </div>
    </div>
  );
}

// =============================================================================
// Section: Methodology
// =============================================================================
function MethodologySection() {
  const rows = [
    ["Data", "600 synthetic applications, seeded ground truth", "Real company data wasn't available; methodology is disclosed, not hidden"],
    ["Cleaning", "Missing/invalid tracked separately, zero rows dropped", "Total Applications is itself a KPI"],
    ["Detection", "Rule-based only (email/phone/repeat match)", "Synopsis Section 18 scopes ML detection as future work"],
    ["Validation", "F1 = 0.905 against known seeded cases", "Precision 86.4%, recall 95.0%"],
    ["Rule D", "Tested, excluded", "0 true positives, 33 false positives \u2014 evidence, not assumption"],
    ["Language", "\u201cFlagged for review,\u201d never \u201cfraudulent\u201d", "Checked mechanically (regex), not just by intent"],
  ];
  return (
    <div className="rounded-lg p-4" style={{ backgroundColor: C.panel, border: `1px solid ${C.border}` }}>
      <h2 style={{ fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "4px" }}>How this system works</h2>
      <p style={{ fontSize: "11px", color: C.textFaint, marginBottom: "14px" }}>
        For a business or agency evaluating whether to trust this system's output.
      </p>
      <div className="flex flex-col gap-2">
        {rows.map(([k, v, note]) => (
          <div key={k} className="grid grid-cols-12 gap-3 py-2" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
            <div className="col-span-2" style={{ fontSize: "11.5px", fontWeight: 600, color: C.amber }}>{k}</div>
            <div className="col-span-5" style={{ fontSize: "11.5px", color: C.text }}>{v}</div>
            <div className="col-span-5" style={{ fontSize: "11px", color: C.textFaint }}>{note}</div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: "10.5px", color: C.textFaint, marginTop: "12px", lineHeight: 1.6 }}>
        AI-Powered Recruitment Analytics &amp; Fraud Detection System &middot; built for Jobzio Manpower &middot;
        no candidate anywhere in this system is described as confirmed fraudulent.
      </p>
    </div>
  );
}

function RegisteredCandidatesSection() {
  const [query, setQuery] = useState("");
  const [resumeOnly, setResumeOnly] = useState(false);
  const [selected, setSelected] = useState(null);
  const registered = readStored("jobzio-registered-candidates", []);
  const applications = readStored("jobzio-applications", []);
  const filtered = registered.filter((candidate) => `${candidate.name} ${candidate.email} ${candidate.skills} ${candidate.education}`.toLowerCase().includes(query.toLowerCase()) && (!resumeOnly || candidate.resume));
  return <div className="talent-pool"><div className="talent-summary"><div><span className="eyebrow">Live candidate records</span><h2>Registered talent pool</h2><p>Profiles created through the candidate workflow appear here automatically.</p></div><div className="talent-summary-stats"><span><strong>{registered.length}</strong> registered</span><span><strong>{registered.filter((candidate) => candidate.resume).length}</strong> with resumes</span></div></div><div className="talent-toolbar"><div className="search-field"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, education or skills" /></div><button className={resumeOnly ? "filter-active" : "filter-button"} onClick={() => setResumeOnly((value) => !value)}><SlidersHorizontal size={14} /> Resume attached</button></div><div className="talent-table-wrap"><table className="talent-table"><thead><tr><th>Candidate</th><th>Education</th><th>Experience</th><th>Applications</th><th>Resume</th><th></th></tr></thead><tbody>{filtered.map((candidate) => <tr key={candidate.email}><td><strong>{candidate.name}</strong><small>{candidate.email} · {candidate.phone}</small></td><td>{candidate.education || "Not provided"}</td><td>{candidate.experience || "Entry level"}</td><td><span className="count-badge">{applications.filter((application) => application.candidateEmail === candidate.email).length || "—"}</span></td><td>{candidate.resume ? <span className="resume-label"><FileText size={13} /> {candidate.resume.name}</span> : <span className="missing-label">Missing</span>}</td><td><button className="view-button" onClick={() => setSelected(candidate)}><Eye size={14} /> View</button></td></tr>)}{filtered.length === 0 && <tr><td colSpan="6" className="empty-table">No registered candidates match this view.</td></tr>}</tbody></table></div>{selected && <div className="candidate-modal-backdrop" onClick={() => setSelected(null)}><div className="candidate-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X size={16} /></button><span className="eyebrow">Candidate profile</span><h2>{selected.name}</h2><p className="modal-email">{selected.email} · {selected.phone}</p><div className="modal-details"><span><GraduationCap size={15} /> {selected.education || "Education not provided"}</span><span><BriefcaseBusiness size={15} /> {selected.experience || "Entry level"}</span><span><MapPin size={15} /> {selected.location || "Location not provided"}</span></div><h3>Skills</h3><p>{selected.skills || "No skills added yet."}</p>{selected.resume && <div className="resume-file"><FileText size={18} /><strong>{selected.resume.name}</strong><Check size={16} className="success-icon" /></div>}</div></div>}</div>;
}

// =============================================================================
// Main app -- sidebar navigation, business-tool shell
// =============================================================================
const SECTIONS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "candidates", label: "Candidates", icon: ListFilter, badge: 600 },
  { key: "talent", label: "Talent Pool", icon: Users },
  { key: "review", label: "Review Queue", icon: ShieldAlert, badge: 88 },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "methodology", label: "Methodology", icon: BookOpen },
];

function CandidateRegistrationPage({ onAuthenticated, onBack }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", education: "", skills: "", experience: "", location: "", resume: null });
  const [error, setError] = useState("");
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email.includes("@") || form.password.length < 8 || !form.phone || !form.education || !form.skills) { setError("Please complete the required fields and use an 8-character password."); return; }
    const profile = { name: form.name, email: form.email, role: "candidate", phone: form.phone, education: form.education, skills: form.skills, experience: form.experience, location: form.location };
    localStorage.setItem("jobzio-session", JSON.stringify(profile));
    localStorage.setItem("jobzio-profile", JSON.stringify(profile));
    if (form.resume) localStorage.setItem("jobzio-resume", JSON.stringify({ name: form.resume.name, size: `${(form.resume.size / 1024 / 1024).toFixed(2)} MB`, uploaded: new Date().toLocaleDateString(), type: form.resume.type }));
    const registered = readStored("jobzio-registered-candidates", []).filter((item) => item.email !== profile.email);
    localStorage.setItem("jobzio-registered-candidates", JSON.stringify([...registered, { ...profile, resume: form.resume ? { name: form.resume.name, size: `${(form.resume.size / 1024 / 1024).toFixed(2)} MB` } : null }]));
    onAuthenticated(profile);
  };
  return <div className="registration-page"><div className="registration-top"><button type="button" className="back-button" onClick={onBack}><ChevronLeft size={16} /> Back to sign in</button><div className="brand-lockup dark"><span className="brand-mark"><BriefcaseBusiness size={18} /></span> Jobzio</div><span className="registration-step">Candidate registration · 1 of 1</span></div><main className="registration-main"><div className="registration-intro"><span className="eyebrow">Start your next chapter</span><h1>Build a profile<br /><em>worth finding.</em></h1><p>Tell us about yourself once. We’ll help the right teams discover your experience.</p></div><form className="registration-form" onSubmit={submit}><section className="registration-section"><div className="section-number">01</div><div className="section-content"><h2>About you</h2><div className="two-col"><label>Full name *<input value={form.name} onChange={update("name")} placeholder="Aarav Mehta" /></label><label>Email address *<input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" /></label></div><div className="two-col"><label>Phone number *<input value={form.phone} onChange={update("phone")} placeholder="+91 98765 43210" /></label><label>Current location<input value={form.location} onChange={update("location")} placeholder="Bengaluru, India" /></label></div></div></section><section className="registration-section"><div className="section-number">02</div><div className="section-content"><h2>Your experience</h2><div className="two-col"><label>Education *<input value={form.education} onChange={update("education")} placeholder="B.Tech in Computer Science" /></label><label>Experience<input value={form.experience} onChange={update("experience")} placeholder="3 years in product engineering" /></label></div><label>Skills * <span className="label-hint">comma separated</span><input value={form.skills} onChange={update("skills")} placeholder="React, Python, Product design" /></label></div></section><section className="registration-section"><div className="section-number">03</div><div className="section-content"><h2>Resume and access</h2><label className="registration-upload large">Upload resume <span className="label-hint">PDF, DOC or DOCX · optional</span><input type="file" accept=".pdf,.doc,.docx,application/pdf" onChange={(event) => setForm((current) => ({ ...current, resume: event.target.files[0] || null }))} /><span className="upload-prompt"><Upload size={20} /><strong>{form.resume ? form.resume.name : "Choose your resume"}</strong><small>{form.resume ? `${(form.resume.size / 1024 / 1024).toFixed(2)} MB ready to upload` : "Your latest resume helps recruiters understand your story"}</small></span></label><label>Password *<input type="password" value={form.password} onChange={update("password")} placeholder="At least 8 characters" /></label></div></section>{error && <div className="form-error">{error}</div>}<button className="primary-button registration-submit" type="submit">Create candidate account <ArrowRight size={16} /></button></form></main></div>;
}

function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", education: "", skills: "", experience: "", resume: null });
  const [error, setError] = useState("");
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const uploadRegistrationResume = (event) => setForm((current) => ({ ...current, resume: event.target.files[0] || null }));
  const submit = (event) => {
    event.preventDefault();
    if (!form.email || !form.email.includes("@") || form.password.length < 8 || (mode === "register" && (!form.name || (role === "candidate" && (!form.phone || !form.education || !form.skills))))) { setError(mode === "login" ? "Enter a valid email and an 8-character password." : "Complete the required profile fields to continue."); return; }
    const roleDetails = ACCESS_ROLES.find((item) => item.value === role);
    const profile = mode === "register" ? { name: form.name, email: form.email, role, roleLabel: roleDetails.label, phone: form.phone, education: form.education, skills: form.skills, experience: form.experience } : { name: role === "candidate" ? (form.email.split("@")[0] || "Candidate") : roleDetails.label, email: form.email, role, roleLabel: roleDetails.label };
    localStorage.setItem("jobzio-session", JSON.stringify(profile));
    if (mode === "register" && role === "candidate") {
      localStorage.setItem("jobzio-profile", JSON.stringify(profile));
      if (form.resume) localStorage.setItem("jobzio-resume", JSON.stringify({ name: form.resume.name, size: `${(form.resume.size / 1024 / 1024).toFixed(2)} MB`, uploaded: new Date().toLocaleDateString(), type: form.resume.type }));
    }
    onAuthenticated(profile);
  };
  if (mode === "register" && role === "candidate") return <CandidateRegistrationPage onAuthenticated={onAuthenticated} onBack={() => setMode("login")} />;
  return (
    <div className="auth-page">
      <div className="auth-visual"><div className="brand-lockup"><span className="brand-mark"><BriefcaseBusiness size={18} /></span> Jobzio</div><div className="auth-copy"><span className="eyebrow">Recruitment, with clarity</span><h1>Better matches.<br /><em>Faster starts.</em></h1><p>One calm workspace for candidates and the teams building their next chapter.</p></div><div className="auth-proof"><Check size={15} /> Trusted application tracking for modern teams</div></div>
      <div className="auth-panel"><div className="auth-mobile-brand"><span className="brand-mark"><BriefcaseBusiness size={16} /></span> Jobzio</div><div className="auth-form-wrap"><span className="eyebrow">Welcome back</span><h2>{mode === "login" ? "Sign in to your workspace" : "Create your profile"}</h2><p className="muted">{mode === "login" ? "Pick up where you left off." : "Join the network and start your next move."}</p><div className="role-switch" role="tablist">{["candidate", "recruiter"].map((item) => <button key={item} type="button" className={role === item ? "active" : ""} onClick={() => setRole(item)}>{item === "candidate" ? <UserRound size={15} /> : <Building2 size={15} />} {item}</button>)}</div><form onSubmit={submit} className="auth-form">{mode === "register" && <label>Full name<input value={form.name} onChange={update("name")} placeholder="Aarav Mehta" /></label>}<label>Email address<div className="input-icon"><Mail size={16} /><input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" /></div></label><label>Password<div className="input-icon"><LockKeyhole size={16} /><input type={showPassword ? "text" : "password"} value={form.password} onChange={update("password")} placeholder="At least 8 characters" /><button type="button" className="password-toggle" onClick={() => setShowPassword((visible) => !visible)} aria-label="Show password">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label>{error && <div className="form-error">{error}</div>}<button className="primary-button" type="submit">{mode === "login" ? "Sign in" : "Create account"}<ArrowRight size={16} /></button></form><p className="auth-switch">{mode === "login" ? "New to Jobzio?" : "Already have an account?"} <button type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create an account" : "Sign in"}</button></p><p className="demo-note">Demo mode: any valid email and password will open the selected workspace.</p></div></div>
    </div>
  );
}

function CandidateWorkspace({ session, onLogout }) {
  const [page, setPage] = useState("home");
  const [profile, setProfile] = useState(() => readStored("jobzio-profile", { name: session.name, email: session.email, phone: session.phone || "", location: session.location || "", education: session.education || "", headline: "", skills: session.skills || "", experience: session.experience || "" }));
  const [resume, setResume] = useState(() => readStored("jobzio-resume", null));
  const [applications, setApplications] = useState(() => readStored("jobzio-applications", []));
  const [jobSearch, setJobSearch] = useState("");
  const [jobFilter, setJobFilter] = useState("all");
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");
  const update = (key) => (event) => setProfile((current) => ({ ...current, [key]: event.target.value }));
  const saveProfile = (event) => { event.preventDefault(); localStorage.setItem("jobzio-profile", JSON.stringify(profile)); localStorage.setItem("jobzio-session", JSON.stringify({ ...session, ...profile })); const candidates = readStored("jobzio-registered-candidates", []).filter((item) => item.email !== profile.email); localStorage.setItem("jobzio-registered-candidates", JSON.stringify([...candidates, { ...profile, resume }])); setSaved(true); window.setTimeout(() => setSaved(false), 2200); };
  const uploadResume = (event) => { const file = event.target.files[0]; if (!file || file.size > 10 * 1024 * 1024) { setNotice("Please choose a PDF, DOC or DOCX file smaller than 10 MB."); return; } const next = { name: file.name, size: `${(file.size / 1024 / 1024).toFixed(2)} MB`, uploaded: new Date().toLocaleDateString(), type: file.type }; setResume(next); localStorage.setItem("jobzio-resume", JSON.stringify(next)); setNotice("Resume uploaded successfully."); };
  const apply = (job) => { if (applications.some((application) => application.jobId === job.id)) { setPage("applications"); return; } const next = [...applications, { id: `APP-${Date.now().toString().slice(-6)}`, candidateEmail: profile.email, jobId: job.id, jobTitle: job.title, company: job.company, status: "Applied", appliedAt: new Date().toLocaleDateString() }]; setApplications(next); localStorage.setItem("jobzio-applications", JSON.stringify(next)); setNotice(`Application sent to ${job.company}.`); setPage("applications"); };
  const firstName = (profile.name || "Candidate").split(" ")[0];
  const filteredJobs = JOBS.filter((job) => (jobSearch === "" || `${job.title} ${job.company} ${job.location} ${job.skills.join(" ")}`.toLowerCase().includes(jobSearch.toLowerCase())) && (jobFilter === "all" || job.department === jobFilter));
  const nav = [{ key: "home", label: "Overview", icon: LayoutDashboard }, { key: "jobs", label: "Find jobs", icon: BriefcaseBusiness }, { key: "applications", label: "Applications", icon: ClipboardList }, { key: "profile", label: "My profile", icon: UserRound }];
  return <div className="candidate-app"><header className="candidate-header"><div className="brand-lockup dark"><span className="brand-mark"><BriefcaseBusiness size={18} /></span> Jobzio</div><nav className="candidate-nav">{nav.map((item) => <button key={item.key} className={page === item.key ? "active" : ""} onClick={() => setPage(item.key)}><item.icon size={15} /> {item.label}</button>)}</nav><div className="candidate-user"><span>{firstName}</span><button onClick={onLogout} title="Sign out"><LogOut size={16} /></button></div></header><main className="candidate-main">{notice && <div className="success-banner"><Check size={15} /> {notice}<button onClick={() => setNotice("")}><X size={14} /></button></div>}{page === "home" && <><div className="candidate-welcome"><div><span className="eyebrow">Candidate workspace</span><h1>Good morning, {firstName}.</h1><p>Keep your profile ready for the right opportunity.</p></div><div className="profile-score"><strong>{resume ? "85" : "55"}%</strong><span>profile strength</span></div></div><div className="candidate-stats"><button onClick={() => setPage("applications")}><ClipboardList size={19} /><strong>{applications.length}</strong><span>Applications</span></button><button onClick={() => setPage("jobs")}><BriefcaseBusiness size={19} /><strong>{JOBS.length}</strong><span>Open roles</span></button><button onClick={() => setPage("profile")}><UserRoundCheck size={19} /><strong>{resume ? "Ready" : "Add"}</strong><span>Resume status</span></button></div><section className="candidate-card featured-jobs"><div className="card-heading"><div><h2>Recommended for you</h2><p>Roles selected from your skills and preferences.</p></div><button className="text-button" onClick={() => setPage("jobs")}>View all <ArrowRight size={14} /></button></div><div className="job-mini-grid">{JOBS.slice(0, 3).map((job) => <JobCard key={job.id} job={job} applied={applications.some((application) => application.jobId === job.id)} onApply={apply} compact />)}</div></section></>}{page === "jobs" && <section><div className="page-heading"><div><span className="eyebrow">Opportunities</span><h1>Find your next role</h1><p>Explore roles where your work can make a difference.</p></div></div><div className="job-toolbar"><div className="search-field"><Search size={16} /><input value={jobSearch} onChange={(event) => setJobSearch(event.target.value)} placeholder="Search roles, skills or companies" /></div><select value={jobFilter} onChange={(event) => setJobFilter(event.target.value)}><option value="all">All departments</option>{DEPARTMENTS.map((department) => <option key={department.name} value={department.name}>{department.name}</option>)}</select></div><div className="job-list">{filteredJobs.map((job) => <JobCard key={job.id} job={job} applied={applications.some((application) => application.jobId === job.id)} onApply={apply} />)}{filteredJobs.length === 0 && <div className="candidate-card empty-results">No roles match those filters.</div>}</div></section>}{page === "applications" && <section><div className="page-heading"><div><span className="eyebrow">Your journey</span><h1>Application tracking</h1><p>See where every application stands.</p></div></div><div className="application-list">{applications.length ? applications.map((application) => <ApplicationRow key={application.id} application={application} />) : <div className="candidate-card empty-results"><ClipboardList size={24} /><strong>No applications yet</strong><span>Browse open roles and send your first application.</span><button className="primary-button compact" onClick={() => setPage("jobs")}>Find jobs <ArrowRight size={15} /></button></div>}</div></section>}{page === "profile" && <section><div className="page-heading"><div><span className="eyebrow">Your information</span><h1>My profile</h1><p>Keep your details and resume current for recruiters.</p></div></div><div className="candidate-grid"><section className="candidate-card profile-card"><div className="card-heading"><div><h2>Personal profile</h2><p>Recruiters see this information when you apply.</p></div><UserRound size={20} /></div><form onSubmit={saveProfile} className="profile-form"><label>Full name<input value={profile.name} onChange={update("name")} /></label><div className="two-col"><label>Email<input value={profile.email} onChange={update("email")} /></label><label>Phone<input value={profile.phone} onChange={update("phone")} /></label></div><div className="two-col"><label>Current location<input value={profile.location} onChange={update("location")} placeholder="Bengaluru, India" /></label><label>Education<input value={profile.education} onChange={update("education")} placeholder="B.Tech in Computer Science" /></label></div><div className="two-col"><label>Headline<input value={profile.headline} onChange={update("headline")} placeholder="Software developer" /></label><label>Experience<input value={profile.experience} onChange={update("experience")} placeholder="3 years" /></label></div><label>Skills <span className="label-hint">comma separated</span><input value={profile.skills} onChange={update("skills")} placeholder="React, Python, Product design" /></label><button className="primary-button compact" type="submit">{saved ? <><Check size={16} /> Saved</> : <>Save profile <ArrowRight size={16} /></>}</button></form></section><ResumeCard resume={resume} uploadResume={uploadResume} /></div></section>}</main></div>;
}

function JobCard({ job, applied, onApply, compact = false }) {
  return <article className={`job-card ${compact ? "compact" : ""}`}><div className="job-card-top"><div className="company-avatar">{job.company[0]}</div><div><h3>{job.title}</h3><p>{job.company}</p></div><span className="job-type">{job.type}</span></div><div className="job-meta"><span><MapPin size={13} /> {job.location}</span><span><BriefcaseBusiness size={13} /> {job.salary}</span></div>{!compact && <p className="job-description">{job.description}</p>}<div className="job-footer"><div className="skill-tags">{job.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><button className={applied ? "applied-button" : "apply-button"} onClick={() => onApply(job)}>{applied ? <><Check size={14} /> Applied</> : <>Apply now <ArrowRight size={14} /></>}</button></div></article>;
}

function ApplicationRow({ application }) {
  const stages = ["Applied", "Under Review", "Shortlisted", "Interview Scheduled", "Offer Extended"];
  const current = stages.indexOf(application.status);
  return <article className="application-row"><div className="company-avatar">{application.company[0]}</div><div className="application-info"><h3>{application.jobTitle}</h3><p>{application.company} · Applied {application.appliedAt}</p><div className="status-track">{stages.map((stage, index) => <div key={stage} className={index <= current ? "reached" : ""}><span></span><small>{stage}</small></div>)}</div></div><span className="status-pill">{application.status}</span></article>;
}

function ResumeCard({ resume, uploadResume }) {
  return <section className="candidate-card resume-card"><div className="card-heading"><div><h2>Your resume</h2><p>PDF or DOCX, up to 10 MB.</p></div><FileText size={20} /></div>{resume ? <div className="resume-file"><span className="file-icon"><FileText size={18} /></span><div><strong>{resume.name}</strong><small>{resume.size} · Uploaded {resume.uploaded}</small></div><Check size={17} className="success-icon" /></div> : <div className="upload-zone"><Upload size={23} /><strong>Upload your resume</strong><span>Drag and drop or browse files</span></div>}<label className="upload-button"><Plus size={15} /> {resume ? "Replace resume" : "Choose a file"}<input type="file" accept=".pdf,.doc,.docx,application/pdf" onChange={uploadResume} /></label><div className="resume-preview"><Eye size={14} /> Resume preview available in your profile record</div></section>;
}

function CandidatePortal({ session, onLogout }) {
  const [profile, setProfile] = useState(() => JSON.parse(localStorage.getItem("jobzio-profile") || "null") || { name: session.name, email: session.email, phone: "", location: "", headline: "", skills: "" });
  const [resume, setResume] = useState(() => JSON.parse(localStorage.getItem("jobzio-resume") || "null"));
  const [saved, setSaved] = useState(false);
  const update = (key) => (event) => setProfile((current) => ({ ...current, [key]: event.target.value }));
  const saveProfile = (event) => { event.preventDefault(); localStorage.setItem("jobzio-profile", JSON.stringify(profile)); setSaved(true); window.setTimeout(() => setSaved(false), 2200); };
  const uploadResume = (event) => { const file = event.target.files[0]; if (!file) return; const next = { name: file.name, size: `${(file.size / 1024 / 1024).toFixed(2)} MB`, uploaded: new Date().toLocaleDateString() }; setResume(next); localStorage.setItem("jobzio-resume", JSON.stringify(next)); };
  const firstName = (profile.name || "Candidate").split(" ")[0];
  return <div className="candidate-app"><header className="candidate-header"><div className="brand-lockup dark"><span className="brand-mark"><BriefcaseBusiness size={18} /></span> Jobzio</div><div className="candidate-user"><span>{firstName}</span><button onClick={onLogout} title="Sign out"><LogOut size={16} /></button></div></header><main className="candidate-main"><div className="candidate-welcome"><div><span className="eyebrow">Candidate workspace</span><h1>Good morning, {firstName}.</h1><p>Keep your profile ready for the right opportunity.</p></div><div className="profile-score"><strong>{resume ? "85" : "55"}%</strong><span>profile strength</span></div></div><div className="candidate-grid"><section className="candidate-card profile-card"><div className="card-heading"><div><h2>Your profile</h2><p>Recruiters see this information when you apply.</p></div><UserRound size={20} /></div><form onSubmit={saveProfile} className="profile-form"><label>Full name<input value={profile.name} onChange={update("name")} /></label><div className="two-col"><label>Email<input value={profile.email} onChange={update("email")} /></label><label>Phone<input value={profile.phone} onChange={update("phone")} placeholder="+91 98765 43210" /></label></div><div className="two-col"><label>Current location<input value={profile.location} onChange={update("location")} placeholder="Bengaluru, India" /></label><label>Headline<input value={profile.headline} onChange={update("headline")} placeholder="Software developer" /></label></div><label>Skills <span className="label-hint">comma separated</span><input value={profile.skills} onChange={update("skills")} placeholder="React, Python, Product design" /></label><button className="primary-button compact" type="submit">{saved ? <><Check size={16} /> Saved</> : <>Save profile <ArrowRight size={16} /></>}</button></form></section><aside className="candidate-side"><section className="candidate-card resume-card"><div className="card-heading"><div><h2>Your resume</h2><p>PDF or DOCX, up to 10 MB.</p></div><FileText size={20} /></div>{resume ? <div className="resume-file"><span className="file-icon"><FileText size={18} /></span><div><strong>{resume.name}</strong><small>{resume.size} · Uploaded {resume.uploaded}</small></div><Check size={17} className="success-icon" /></div> : <div className="upload-zone"><Upload size={23} /><strong>Upload your resume</strong><span>Drag and drop or browse files</span></div>}<label className="upload-button"><Plus size={15} /> {resume ? "Replace resume" : "Choose a file"}<input type="file" accept=".pdf,.doc,.docx" onChange={uploadResume} /></label></section><section className="candidate-card application-card"><div className="card-heading"><div><h2>Applications</h2><p>Your activity at a glance.</p></div><BriefcaseBusiness size={20} /></div><div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={20} /></div><strong>No applications yet</strong><span>Complete your profile to discover roles matched to you.</span><button type="button" className="text-button">Explore open roles <ArrowRight size={14} /></button></div></section></aside></div></main></div>;
}

export default function RecruitmentPlatform() {
  const [session, setSession] = useState(() => JSON.parse(localStorage.getItem("jobzio-session") || "null"));
  const [section, setSection] = useState("overview");
  const logout = () => { localStorage.removeItem("jobzio-session"); setSession(null); };
  if (!session) return <AuthPage onAuthenticated={setSession} />;
  const hrLabel = session.roleLabel || "Company HR / Recruitment Firm HR";
  if (session.role === "candidate") return <CandidateWorkspace session={session} onLogout={logout} />;
  return (
    <div className="w-full min-h-screen flex" style={{ backgroundColor: C.bg, fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        input:focus, select:focus { outline: none; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
      `}</style>

      <aside className="w-56 shrink-0 p-4 flex flex-col gap-4" style={{ backgroundColor: C.panel, borderRight: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2 px-1 mb-2">
          <Building2 size={16} style={{ color: C.amber }} />
          <div>
            <div style={{ fontSize: "12.5px", fontWeight: 700, color: C.text }}>Jobzio Manpower</div>
            <div style={{ fontSize: "9.5px", color: C.textFaint }}>Recruitment Ops Platform</div>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {SECTIONS.map((s) => (
            <SidebarLink key={s.key} icon={s.icon} label={s.label} badge={s.badge} active={section === s.key} onClick={() => setSection(s.key)} />
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-1.5 px-1" style={{ fontSize: "10px", color: C.textFaint }}>
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ backgroundColor: C.teal }} />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ backgroundColor: C.teal }} />
          </span>
          600 applications loaded
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 min-w-0 overflow-x-hidden">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
          <div>
            <h1 style={{ fontSize: "15px", fontWeight: 600, color: C.text }}>{SECTIONS.find((s) => s.key === section).label}</h1>
            <p style={{ fontSize: "11px", color: C.textFaint, marginTop: "2px" }}>
              AI-Powered Recruitment Analytics &amp; Fraud Detection System &middot; synthetic dataset, seeded ground truth
            </p>
          </div>
          <div className="flex items-center gap-2"><div className="flex items-center gap-1.5 px-2.5 py-1 rounded" style={{ fontSize: "10.5px", backgroundColor: C.panelAlt, color: C.textDim, border: `1px solid ${C.border}` }}>
            <Info size={11} /> Every figure traces to Phases 1&ndash;6 &middot; nothing here is illustrative
          </div><span className="hr-role-label">{hrLabel}</span><button onClick={logout} className="logout-button" title="Log out"><LogOut size={14} /> Log out</button></div>
        </div>

        {section === "overview" && <OverviewSection />}
        {section === "candidates" && <CandidatesSection />}
        {section === "talent" && <RegisteredCandidatesSection />}
        {section === "review" && <ReviewQueueSection />}
        {section === "analytics" && <AnalyticsSection />}
        {section === "methodology" && <MethodologySection />}
      </main>
    </div>
  );
}

