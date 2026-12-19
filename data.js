const ORG_NAME = "Riverside Community Library";
const CATEGORIES = ["Membership", "Borrowing & Returns", "Events & Rooms", "Digital Services"];
const AUDIENCES = ["New Visitors", "Students", "Parents & Guardians"];
const FAQS = [
    { id: 1, category: "Membership", audience: "New Visitors", views: 940, updated: "2026-10-12",
      q: "How do I get a library card?",
      a: "Visit any branch with a photo ID and proof of address. Your card is issued on the spot and is free for residents. You can also pre-register online and get the card later." },
    { id: 2, category: "Membership", audience: "Students", views: 610, updated: "2026-09-03",
      q: "Do students get a discount or special access?",
      a: "Students with a valid school or college ID get free access to study rooms, extended loan periods of 28 days and access to exam-prep databases." },
    { id: 3, category: "Membership", audience: "Parents & Guardians", views: 400, updated: "2026-08-21",
      q: "Can my child have their own card?",
      a: "Yes, children under 16 can have a junior card. A parent or guardian must sign the application form and show their own ID." },
    { id: 4, category: "Borrowing & Returns", audience: "New Visitors", views: 789, updated: "2026-11-11",
      q: "How many books can I borrow at one time?",
      a: "Adult members can borrow up to 10 items at once. Junior members can borrow up to 6 items. DVDs and magazines count towards the limit." },
    { id: 5, category: "Borrowing & Returns", audience: "Students", views: 605, updated: "2026-04-01",
      q: "How do I renew a book?",
      a: "Log into your account and select 'Renew', call the front desk or visit the branch. Items can be renewed only twice unless another member has reserved them." },
    { id: 6, category: "Borrowing & Returns", audience: "Parents & Guardians", views: 800, updated: "2026-05-05",
      q: "Are there late fees on children's books?",
      a: "No, children's items never accrue late fees, but a replacement fee may apply if the book is lost or damaged." },
    { id: 7, category: "Events & Rooms", audience: "Parents & Guardians", views: 450, updated: "2026-10-08",
      q: "Are there weekend activities for children?",
      a: "Yes. Story time runs every Saturday at 10:30am and a craft workshop every first Sunday of the month. Entry is free, no booking is needed." },
    { id: 8, category: "Events & Rooms", audience: "Students", views: 560, updated: "2026-08-11",
      q: "How do I book a study room?",
      a: "Go to the front page or ask at the front desk. Rooms can be booked for up to 2 hours per day, up to 7 days in advance." },
    { id: 9, category: "Digital Services", audience: "New Visitors", views: 780, updated: "2026-10-20",
      q: "How do I access e-books and audiobooks?",
      a: "Sign in with your library card number and PIN on our digital portal. You can borrow up to 5 digital titles at once for up to 14 days." },
    { id: 10, category: "Digital Services", audience: "Students", views: 900, updated: "2026-03-15",
      q: "Is free Wi-Fi available?",
      a: "Yes, free Wi-Fi is available in all branches. Ask the front desk for the daily password. Printing is also available at a small per-page cost." }
];

const CONTACT = {
    email: "help@riverside-library.example",
    phone: "+91 98750089674",
    hours: "Mon-Sat, 9:00 AM to 6:00 PM",
    address: "12 Library Road, Dehradun, Uttarakhand"
};