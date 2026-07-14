import React from "react";
import Card from "./components/Card";


const App = () => {
  const jobs = [
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png",
      company: "Google",
      datePosted: "3 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$95/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
      company: "Amazon",
      datePosted: "5 days ago",
      post: "Senior UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      company: "Netflix",
      datePosted: "1 week ago",
      post: "Product Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Remote",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      company: "Apple",
      datePosted: "2 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/a/a9/Microsoft_logo.svg",
      company: "Microsoft",
      datePosted: "2 weeks ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$100/hr",
      location: "Noida, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
      company: "Meta",
      datePosted: "4 days ago",
      post: "React Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "Remote",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      company: "LinkedIn",
      datePosted: "10 days ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$115/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
      company: "Tesla",
      datePosted: "3 weeks ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$105/hr",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg",
      company: "Walmart Global Tech",
      datePosted: "6 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$80/hr",
      location: "Chennai, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/7/76/Adobe_logo.svg",
      company: "Adobe",
      datePosted: "1 month ago",
      post: "UX Researcher",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Gurugram, India",
    },
  ];

  return (
    <div className="parent">
      {jobs.map(function(elem) {
        return  <Card
  company={elem.company}
  datePosted={elem.datePosted}
  post={elem.post}
  tag1={elem.tag1}
  tag2={elem.tag2}
  pay={elem.pay}
  brandLogo={elem.brandLogo}
  location={elem.location}
/>
        
})}
    </div>
  );
};

export default App;