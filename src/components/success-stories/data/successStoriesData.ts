export interface SuccessStoryItem {
  id: number;
  name: string;
  image: string;
  description: string;
}

export interface SuccessVideoItem {
  id: number;
  url: string;
}

export interface SuccessImageItem {
  id: number;
  image: string;
}

// 17 Live S3 Images from https://counselindia.com/success-stories
export const successImages: SuccessImageItem[] = [
  {
    id: 1,
    image: "/success-stories/whatsapp-image-2024-04-25-at-3-27-15-pm-1714039211.jpeg",
  },
  {
    id: 2,
    image: "/success-stories/whatsapp-image-2024-04-26-at-1-18-46-pm-1714118745.jpeg",
  },
  {
    id: 3,
    image: "/success-stories/whatsapp-image-2024-04-26-at-1-18-48-pm-1714118821.jpeg",
  },
  {
    id: 4,
    image: "/success-stories/whatsapp-image-2024-04-26-at-1-18-46-pm-1-1714118757.jpeg",
  },
  {
    id: 5,
    image: "/success-stories/whatsapp-image-2024-04-25-at-3-27-55-pm-1714039164.jpeg",
  },
  {
    id: 6,
    image: "/success-stories/whatsapp-image-2024-04-26-at-1-18-46-pm-2-1714118772.jpeg",
  },
  {
    id: 7,
    image: "/success-stories/whatsapp-image-2024-04-25-at-3-27-15-pm-1-1714120830.jpeg",
  },
  {
    id: 8,
    image: "/success-stories/1-1719409425.jpg",
  },
  {
    id: 9,
    image: "/success-stories/2-1719409439.jpg",
  },
  {
    id: 10,
    image: "/success-stories/3-1719409452.jpg",
  },
  {
    id: 11,
    image: "/success-stories/4-1719409465.jpg",
  },
  {
    id: 12,
    image: "/success-stories/5-1719409478.jpg",
  },
  {
    id: 13,
    image: "/success-stories/6-1719409491.jpg",
  },
  {
    id: 14,
    image: "/success-stories/7-1719409503.jpg",
  },
  {
    id: 15,
    image: "/success-stories/8-1719409514.jpg",
  },
  {
    id: 16,
    image: "/success-stories/9-1719409526.jpg",
  },
  {
    id: 17,
    image: "/success-stories/10-1719409536.jpg",
  },
];

// 9 Live YouTube Video Embeds from https://counselindia.com/success-stories
export const successVideos: SuccessVideoItem[] = [
  { id: 1, url: "https://www.youtube.com/embed/gGmCLXHwpng" },
  { id: 2, url: "https://www.youtube.com/embed/jgIRAux3GOk" },
  { id: 3, url: "https://www.youtube.com/embed/6BS5gwnIX0E" },
  { id: 4, url: "https://www.youtube.com/embed/GWhla328qO0" },
  { id: 5, url: "https://www.youtube.com/embed/3I9rbscf8IM" },
  { id: 6, url: "https://www.youtube.com/embed/NQ9XTz3hY1Q" },
  { id: 7, url: "https://www.youtube.com/embed/AUXw7fYj9LA" },
  { id: 8, url: "https://www.youtube.com/embed/p5FDJFhCEXw" },
  { id: 9, url: "https://www.youtube.com/embed/jS1b4MB_oYY" },
];

// Testimonials exactly as on https://www.counselindia.com/success-stories (three columns, same order)
export const col1Testimonials: SuccessStoryItem[] = [
  {
    id: 1,
    name: "Shivani Kumari",
    image: "/success-stories/shivani.jpg",
    description:
      "Counsel India helped with my growth and progress. It enhanced my knowledge and also it was helpful along with my Post Graduation. I was been cherished because of the knowledge i had through the course.",
  },
  {
    id: 2,
    name: "Riya Raizada",
    image: "/success-stories/riya.jpg",
    description: "I started helping my own kids, I understand them in better way.",
  },
  {
    id: 3,
    name: "Sachin Soni",
    image: "/success-stories/sachin.jpg",
    description:
      "Counsel india has changed my entire level of thinking and living as thank you sooo much for being all time supportive team",
  },
  {
    id: 4,
    name: "Shelly John",
    image: "/success-stories/shelly.jpg",
    description:
      "I am a mental health practitioner working as counselling psychologist this course was helpful to develop my knowledge in such a good direction and by this I am doing very well in my professional practice. The trainers at Counsel India are very knowledgeable, professional and helpful. They shape the course according to the trainee.",
  },
  {
    id: 5,
    name: "Garry",
    image: "/success-stories/garry.jpg",
    description:
      "When I join counsel india I was unknown to the most of things of psychology and segment wise I understand and step by step also to this situation and most of the time RCI illusion create by the surrounding people but counsel india solve my problem ,No need for this only knowledge and experience basis you can start this.",
  },
  {
    id: 6,
    name: "Shikha Sharma",
    image: "/success-stories/shikha.jpg",
    description:
      "The trainer was really good and well organized, this helped me to learn fast and apply the knowledge. I was able to understand how organizations operate and the importance of job satisfaction among workers.",
  },
  {
    id: 7,
    name: "Shivanjali Sharma",
    image: "/success-stories/shivanjali-sharma.jpg",
    description:
      "Child Psychology sessions helped me comprehend the world of psyche in more depth to a particular topic. Children are like a melted wax and that stage of life can be moulded appropriately if treated properly. Thank you Counsel India for sharing your insights.",
  },
  {
    id: 8,
    name: "Riya",
    image: "/success-stories/riyaa.jpg",
    description:
      "I started helping my own kids, I understand them in better way.Counsel india has changed my entire level of thinking and living as thank you sooo much for being all time supportive team",
  },
  {
    id: 9,
    name: "Anyasa saha",
    image: "/success-stories/anyasa-saha.jpg",
    description:
      "I have done the child psychology course under council india. Very good and well efficient organization. Short time course but very helpful. I will try to join another course in future",
  },
  {
    id: 10,
    name: "Naveen",
    image: "/success-stories/naveen.jpg",
    description:
      "It was super session to me & I learned many things regarding child psychology like developmental milestones, learning disability and preventions and more about it... Thanks to counsel India for conducting these type of work shops to acquire more knowledge ....once again Thanks ?",
  },
  {
    id: 11,
    name: "Sumalatha M",
    image: "/success-stories/sumalatha.jpg",
    description:
      "I had d taken up Child Psychology course.The coaching was really good, coaches also were very understanding and they cleared all the doubts. I had a wonderful experience all together of course the knowledge i gained was remarkable.Thanks to Counsel India for bringing up such short courses which anyone could afford for.??",
  },
  {
    id: 12,
    name: "Lisha Rao",
    image: "/success-stories/lisha-rao.jpg",
    description:
      "It was awesome to learn more about the subject, that is Psychology, from the experts here. It was such an refreshing experience to learn with practical case studies rather than the theory based learning...",
  },
  {
    id: 13,
    name: "Jyoti Patil",
    image: "/success-stories/jyoti.jpg",
    description:
      "Since January 28 I have been joining the Child Psychology class. During this time I have received great guidance on various types of testing counselling and valuable guidance from Anjali Madam Shivangi Madam and Shrestha Madam. Thank you Council India",
  },
  {
    id: 14,
    name: "Sakshi",
    image: "/success-stories/sakshi.jpg",
    description:
      "It was extremely pleasure experience to take the psychology class for Counsel India highly recommended and great teacher",
  },
  {
    id: 15,
    name: "Sonali jha",
    image: "/success-stories/sonali.jpg",
    description:
      "Bangalore- Great organization to learn psychology.Network of great psychologists. Learn and grow and accelerate others to use it's full potential.",
  },
  {
    id: 16,
    name: "Sanchari",
    image: "/success-stories/sanchari.jpg",
    description:
      "It was a great experience. I learnt very well about Child Psychology from our guide. Thank you for giving us such a great opportunity.",
  },
  {
    id: 17,
    name: "Sumatha",
    image: "/success-stories/sumatha.jpg",
    description:
      "I had d taken up Child Psychology course.The coaching was really good, coaches also were very understanding and they cleared all the doubts. I had a wonderful experience all together of course the knowledge i gained was remarkable. Thanks to Counsel India for bringing up such short courses which anyone could afford for.",
  },
  {
    id: 18,
    name: "Ishika Rao",
    image: "/success-stories/ishika.jpg",
    description:
      "It was awesome to learn more about the subject, that is Psychology, from the experts here. It was such an refreshing experience to learn with practical case studies rather than the theory based learning...",
  },
  {
    id: 19,
    name: "Himanshi",
    image: "/success-stories/himanshi.jpg",
    description:
      "I have done the child psychology course under Counsel India. Very good and well efficient organization. Short time course but very helpful. I will try to join another course in future.",
  },
  {
    id: 20,
    name: "Kanika",
    image: "/success-stories/kanika.jpg",
    description:
      "The had enrolled up for Child Psychology course which was amazing, from starting till the end.Kudos to the team! Keep sharing information regarding new courses and all.",
  },
  {
    id: 21,
    name: "Yash",
    image: "/success-stories/yash.jpg",
    description:
      "I have done the child psychology course under Counsel india. Very good and well efficient organization. Short time course but very helpful. I will try to join another course in future",
  },
  {
    id: 22,
    name: "Aayush",
    image: "/success-stories/aayush.jpg",
    description:
      "I learned many things regarding Child Psychology like developmental milestones, learning disability and preventions and more about it... Thanks to Counsel India for conducting this type of work shops to acquire more knowledge. Once again Thanks.",
  },
  {
    id: 23,
    name: "Gurpreet Kaur",
    image: "/success-stories/gurpreet-kaur.jpg",
    description:
      "I had opted for Child Psychology Certification Program. The coaching was really good, coaches also were very understanding and they cleared all the doubts. I had a wonderful experience all together. The knowledge I gained was remarkable. Thanks to Counsel India.",
  },
  {
    id: 24,
    name: "Ronak Kumar",
    image: "/success-stories/ronak-kumar.jpg",
    description:
      "This course is beautifully designed and helped me so much to upskills myself. Really thank you so much to counsel indi for their support and help.",
  },
  {
    id: 25,
    name: "Suhani Batra",
    image: "/success-stories/suhani-batra.jpg",
    description:
      "Counsel India is a good organization and they helped us in every part of life. They helped me to remove my confusion about the counselling profession because I was misguided about this field. The course they offer is really helpful and inspiring.",
  },
  {
    id: 26,
    name: "Kritika Raut",
    image: "/success-stories/kritika-raut.jpg",
    description:
      "Understanding background of the child psychology was an excellent experience, Treating children with love and care.Accepting children as they are. Providing an atmosphere suitable to them is something that I learnt from this course.",
  },
  {
    id: 27,
    name: "Dr. Hiteshi",
    image: "/success-stories/dr-hiteshi.jpg",
    description:
      "I am a mental health practitioner working as a counselling psychologist this course has helpful develop my knowledge in such a good direction and by this, I am doing very well in my professional practice. The trainers at Counsel India are very knowledgeable, professional, and helpful. They shape the course according to the trainee.",
  },
  {
    id: 28,
    name: "Shruti K",
    image: "/success-stories/shruti-k.jpg",
    description:
      "I have learned a lot from their course. Yet to be incorporated/utilized in my career. But I am very sure that these sessions will definitely come in handy in enhancing my career.",
  },
];

export const col2Testimonials: SuccessStoryItem[] = [
  {
    id: 29,
    name: "Archana Raghav",
    image: "/success-stories/archana-raghav.jpg",
    description:
      "I took up Therapy Masters Course and learnt so many therapies. It was interesting to interact with a new bunch of people from various backgrounds and the trainers explained it well. Thank you Counsel India.",
  },
  {
    id: 30,
    name: "Puneet Singh",
    image: "/success-stories/puneet-singh.jpg",
    description:
      "The therapy master class was good. It gave a decent overview of each therapy. Practical exposure was also very useful.",
  },
  {
    id: 31,
    name: "Neha Yadav",
    image: "/success-stories/neha.jpg",
    description:
      "Counselling Master Course is a very beautiful course. It covers one class on one topic which is very practical and important. But the best part is they are keeping practical classes, procedure classes and teaching marketing and branding also at the same time. Which is giving overall learning to us. Because we all have knowledge but don't know how to increase our clients and Counsel India taught me that. Thank you Guys",
  },
  {
    id: 32,
    name: "Manpreet Malik",
    image: "/success-stories/manpreet.jpg",
    description:
      "Counselling Master Course is an amazing tool provided by Counsel India. It really helped me to get success in life. Thank you for your support.",
  },
  {
    id: 33,
    name: "Sandeep Maslekar",
    image: "/success-stories/sandeep.jpg",
    description:
      "I have experienced Counselling Master Course which is a great learning experience to get success in life. Thank you for providing such a valuable course to the masses.",
  },
  {
    id: 34,
    name: "Divya Verma",
    image: "/success-stories/divya.jpg",
    description:
      "Counselling Master Course is such an amazing initiative! They train you deal with very practical and field problems. One should definitely join! Keep it up guys.",
  },
  {
    id: 35,
    name: "Anjali Kashyap",
    image: "/success-stories/anjali.jpg",
    description:
      "Counselling Master Course is really a great Course. Efforts made by experts is really appreciable. I suggest everyone to take this course and learning Counselling Framework to be successful in life.",
  },
  {
    id: 36,
    name: "Sahil Singh",
    image: "/success-stories/sahil.jpg",
    description:
      "Have done Counselling Master Course from here, Initially I was thinking that it would be like the similar online classes but I was wrong. Got more practical in-depth learning in sessions, and the procedure session added a better clarity to implement my learning.",
  },
  {
    id: 37,
    name: "Esha Sharma",
    image: "/success-stories/esha.jpg",
    description:
      "Counselling Master Course is really a great Course. Efforts made by experts is really appreciable. I suggest everyone to take this course and learning Counselling Framework to be successful in life.",
  },
  {
    id: 38,
    name: "Neha Gupta",
    image: "/success-stories/nehaa.jpg",
    description:
      "I have experienced Counselling Master Course which is a great learning experience to get success in life.",
  },
  {
    id: 39,
    name: "Maninder Kaur",
    image: "/success-stories/maninder-kaur.jpg",
    description:
      "The overall experience was top notch. The classes were perfectly on time and trainers were very professional.",
  },
  {
    id: 40,
    name: "Vishal Yadav",
    image: "/success-stories/vishal.jpg",
    description:
      "Counselling psychology is one such course that requires more of practical knowledge. Inspite of COVID situation, the team managed well through online platform , coming from a psychology background got my basics even more stronger from this experience.",
  },
  {
    id: 41,
    name: "Anand Sinha",
    image: "/success-stories/anand.jpg",
    description:
      "It was the best experience to be a part of Counsel India. A great initiative by the team for building people into professionals. The organization has such friendly experts and they just simplify the counselling technique to make us understand in depth.I took up Counselling Master Course from them and am fully satisfied.",
  },
  {
    id: 42,
    name: "Renuka Rai",
    image: "/success-stories/renuka.jpg",
    description:
      "Great opportunity to explore, discover & learn topics related to psychology. Counsel India enables you to acquire relevant workspace skills and specialisations.",
  },
  {
    id: 43,
    name: "Suriyaa M",
    image: "/success-stories/suriyaa.jpg",
    description:
      "I have learned a lot from their course. Yet to be incorporated/utilized in my career. But I am very sure that these sessions will definitely come in handy in enhancing my career. It was really a great experience and as a mental health professional learning new concepts and working practically on them is always the best.",
  },
  {
    id: 44,
    name: "Shubham Rai",
    image: "/success-stories/shubham.jpg",
    description:
      "The actual meaning of work-life balance can be seen here , they provide the best psychological courses to make this world a better place of understanding people. The pandemic had created a lot of struggle in all age groups and it was It was the right moment to join the course and get well aware of the aspects and support your friends and peer to grow and handle difficult situation.",
  },
  {
    id: 45,
    name: "Vishal Yadav",
    image: "/success-stories/vishall.jpg",
    description:
      "Counselling psychology is one such course that requires more of practical knowledge. Inspite of COVID situation,the team managed well through online platform , coming from a psychology background got my basics even more stronger from this experience.",
  },
  {
    id: 46,
    name: "Komal Joshi",
    image: "/success-stories/komal.jpg",
    description:
      "I had a great time. I learnt a lot from the platform and would recommend it to anyone in the field of Counselling.Thank you so much Counsel India for the support.",
  },
  {
    id: 47,
    name: "Akhil Vedwal",
    image: "/success-stories/akhil.jpg",
    description:
      "An amazing experience with Counsel India. I did my Counselling Master Course with the help of experienced mentors of Counsel India. Sessions were theoretical as well as practical. A good platform to learn more about psychology. I wish for more practical sessions.",
  },
  {
    id: 48,
    name: "Tanya Badhan",
    image: "/success-stories/tanya.jpg",
    description:
      "It was very nice experience I am sharing with counsel india all trainers are well experienced and cooperative many offers they give with different courses i will suggest more people to join Counsel India.",
  },
  {
    id: 49,
    name: "Roshni K Dev",
    image: "/success-stories/roshni-k.jpg",
    description:
      "I'm a Psychology student apart from being a teacher in which I am trained. I want to build my career in Clinical Psychology and want to be a Psychologist. After completing my Internship from Counsel India I really feel I have got what I was actually looking in my career. Special thanks to my Trainers.",
  },
  {
    id: 50,
    name: "Preeti Saini",
    image: "/success-stories/preeti.jpg",
    description:
      "If there’s one thing that I would like you to know about me it’s psychology,it has been my passion ever since i’ve dived into this field, After completing my internship from Counsel India I realised Psychology is not about Theory and books. Real Psychology is Implementation and understanding it Practically.",
  },
  {
    id: 51,
    name: "Dr Jinni Rohan",
    image: "/success-stories/jinni.jpg",
    description:
      "After doing my graduation in Psychology and I was looking for some organization who can train me to understand the real meaning of Psychology. I got to know about Counsel India by my friend and I am really thankful for her. CI is really amazing and I so lucky to have them in my life.",
  },
  {
    id: 52,
    name: "S Murthy",
    image: "/success-stories/s-murthy.jpg",
    description:
      "I’m a spiritual person and enjoy psychology. I think body, mind and soul must be worked upon together else life is waste. After completing my Masters from IGNOU I was totally confused about my future. Now after completing this internship most of my queries are resolved and I have started working in hospital as a Psychologist.",
  },
  {
    id: 53,
    name: "Shreya Jain",
    image: "/success-stories/shreya.jpg",
    description:
      "My experience at CounselIndia has been great. I took up the Counselling Psychology Internship and I am so glad I did.It was amazing to be mentored by such wonderful and experienced people.",
  },
  {
    id: 54,
    name: "Vishal",
    image: "/success-stories/vishalll.jpg",
    description:
      "I had got an amazing experience to learn with counsel India. I've learnt good amount of subject in my internship program",
  },
  {
    id: 55,
    name: "Shreya Verma",
    image: "/success-stories/shreyaa.jpg",
    description:
      "I’m a spiritual person and enjoy psychology. I think body, mind and soul must be worked upon together else life is waste. After completing my Masters from IGNOU I was totally confused about my future. Now after completing this internship most of my queries are resolved and I have started working in hospital as a Psychologist.",
  },
  {
    id: 56,
    name: "Rhea",
    image: "/success-stories/rhea.jpg",
    description:
      "After doing my graduation in Psychology and I was looking for some organization who can train me to understand the real meaning of Psychology. I got to know about Counsel India by my friend and I am really thankful for her. CI is really amazing and I so lucky to have them in my life.",
  },
];

export const col3Testimonials: SuccessStoryItem[] = [
  {
    id: 57,
    name: "Asma",
    image: "/success-stories/asma.jpg",
    description:
      "I'm a Psychology student apart from being a teacher in which I am trained. I want to build my career in Clinical Psychology and want to be a Psychologist. After completing my Internship from Counsel India I really feel I have got what I was actually looking in my career. Special thanks to my Trainers.",
  },
  {
    id: 58,
    name: "Juanita",
    image: "/success-stories/juanita.jpg",
    description:
      "If there’s one thing that I would like you to know about me it’s psychology,it has been my passion ever since i’ve dived into this field, After completing my internship from Counsel India I realised Psychology is not about Theory and books. Real Psychology is Implementation and understanding it Practically.",
  },
  {
    id: 59,
    name: "Rajat Singh",
    image: "/success-stories/rajat.jpg",
    description:
      "The Internship Program offered by Counsel India was very useful and helped me a lot in progressing my career ahead.",
  },
  {
    id: 60,
    name: "Kartik Mudgal",
    image: "/success-stories/kartik.jpg",
    description:
      "I had got an amazing opportunity to get skilled with counsel India. Learnt good amount of skills there",
  },
  {
    id: 61,
    name: "Dev",
    image: "/success-stories/dev.jpg",
    description:
      "I did an internship here. Faculties are very good and supportive. Course material is on point and got a good knowledge by attending this internship.",
  },
  {
    id: 62,
    name: "Saumya Gulyani",
    image: "/success-stories/saumya.jpg",
    description:
      "CounselIndia is an amazing platform to learn about mental health and its related aspects. I got the opportunity to attend a wholesome one day internship, offered by them. I would definitely definitely recommend working with them :)",
  },
  {
    id: 63,
    name: "Shubhangi Sharma",
    image: "/success-stories/shubhangi.jpg",
    description:
      "Loved the whole process, the way there were discussions in class. It was all so insightful. the teaching and learning process was very smooth and full of interaction. I'd highly recommend this internship to everyone who's searching in the fields of psychology.",
  },
  {
    id: 64,
    name: "Monika Jain",
    image: "/success-stories/monica.jpg",
    description:
      "Counsellor way of instructions is incredible.Her way of dealing with patients is interactive Amazing communication skill to maintain a professional relationship As a intern My experience with Counsel India is amazing...",
  },
  {
    id: 65,
    name: "Sneh Kochar",
    image: "/success-stories/sneh.jpg",
    description:
      "I had a really good time during the internship and the case studies were very knowledgeable. The assignments were interesting as well.",
  },
  {
    id: 66,
    name: "Pragun Sharma",
    image: "/success-stories/pragun.jpg",
    description:
      "An amazing experience with Counsel India. I did my Industrial Internship with the help of experienced mentors of Counsel India. Sessions were theoretical as well as practical. A good platform to learn more about psychology. I wish for more practical sessions.",
  },
  {
    id: 67,
    name: "Farida Taher",
    image: "/success-stories/farida.jpg",
    description:
      "It looks like i have way to go with Counsel India. Initially the journey is fantastic.The Course on career Counselling was very informative and well managed.All the aspects of career counselling were covered in that with explanations from stages of career counselling to the all the strategies required as a counsellor.I would love to attend more such Courses from Counsel India team.",
  },
  {
    id: 68,
    name: "Riya",
    image: "/success-stories/riyaaa.jpg",
    description:
      "Career counselling session was really really informative and gave the clear guidance up on how the career counsellor works. It described the details on how this Counselling can be done in an efficient and in a professional way. The educator presented it in a very good manner. Really happy to learn.",
  },
  {
    id: 69,
    name: "Jojoba",
    image: "/success-stories/jojoba.jpg",
    description:
      "I had been having trouble choosing on a major that could fully utilize my potential. But the extremely trained career counselling expert at Counsel India, Suveen sir, helped me find a clear direction for my academic life. I returned confident about what I had to become. Would definitely recommend students, especially freshmen, to attend it at least once!!",
  },
  {
    id: 70,
    name: "Jidnyasa",
    image: "/success-stories/jidnyasa.jpg",
    description:
      "I used to get always confused about how to start career in counselling and here counselling india taught me the best thing in it",
  },
  {
    id: 71,
    name: "Shivani saha",
    image: "/success-stories/shivaniii.jpg",
    description:
      "Counselling psychology is one such course that requires more of practical knowledge. Inspite of COVID situation, the team managed well through online platform , coming from a psychology background got my basics even more stronger from this internship experience .Mentor services is truly exceptional , Thank you Sonali. Training from Himanshi Ma’am was very great. Had a wonderful experience overall, Thank you team .Along with this it would be beneficial if technical services such as assignment updates and sessions briefings are provided conveniently.",
  },
  {
    id: 72,
    name: "Sujata",
    image: "/success-stories/sujata.jpg",
    description:
      "Counsel India is one of the finest organizations of India for the field of psychology. I specifically recommend it the the newbies of psychology field who want a promising career in psychology. Not only Counsel India helps with the mastery of psychology it also opens the door for further opportunities involving jobs. I specifically loved the study material that was provided to me after each class that is very helpful till date. In future I’d again prefer to Counsel India to accelerate my knowledge for the subject I dearly love.",
  },
  {
    id: 73,
    name: "Amrita",
    image: "/success-stories/amrita.jpg",
    description:
      "Opted CLEP from Counsel India. Overall the program was very informative with practical exposure and learnings.",
  },
  {
    id: 74,
    name: "Komal Saxena",
    image: "/success-stories/image-random-1689577490.jpg",
    description:
      "<p>I was searching for such a program and got to know about the Counsellors Entrepreneurship Program offered by Counsel India. At first I was very hesitated and scared if the program would be useful or not. But after the program had been completed I was very much amazed by the level of deep understandings and learnings I got to learn.</p>",
  },
  {
    id: 75,
    name: "Hitesh Rawat",
    image: "/success-stories/hitesh.jpg",
    description:
      "I attended counsel India's CLEP., it was worth every penny. Very informative and quick workable solutions provided for budding entrepreneurs. Thank you Counsel India.",
  },
  {
    id: 76,
    name: "Ankita Rai",
    image: "/success-stories/ankita.jpg",
    description:
      "I am working as a counselling psychologist. this course was helpful for me as it accelerated my growth in career as a psychologist. The trainers at Counsel India are very knowledgeable, professional and helpful. They shape the course according to the trainee.",
  },
  {
    id: 77,
    name: "Megha Singh",
    image: "/success-stories/megha.jpg",
    description:
      "The moment I joined the course, I felt the positive vibe. The level of details that this course offered was tremendous. Overall the experience was excellent and up to the mark. Love to know more about such courses.",
  },
  {
    id: 78,
    name: "Prachi",
    image: "/success-stories/prachi.jpg",
    description:
      "The trainers were very supportive and helping. They helped me solve all my queries and questions. Now I am able to practice on my own and am confident that I will become a successful psychologist one day.",
  },
  {
    id: 79,
    name: "Muskan Maan",
    image: "/success-stories/image-1658507699678-01-muskan-maan-2-1693906710.jpeg",
    description:
      "I recently had the privilege of enrolling in this psychology Course that left me utterly impressed and profoundly enriched. This course was nothing short of exceptional, and I would like to share my glowing review to encourage others to embark on this enlightening journey.",
  },
  {
    id: 80,
    name: "Anushka Ghosh",
    image: "/success-stories/image-20221207-163301-anushka-ghosh-2-1693906637.jpeg",
    description:
      "The instructors were not just teachers; they were true mentors. Their deep passion for psychology was evident in every lecture, making complex theories and concepts accessible and engrossing, so I would highly recommend this course to everyone.",
  },
  {
    id: 81,
    name: "Balwan Singh",
    image: "/success-stories/image-passport-size-photo-1693906790.jpeg",
    description:
      "Amazing Session. To the point Conversation, all questions answered with real life examples and beautifully conveyed. Personally, learned quite a lot in just few sessions of the Course. Feeling not only satisfied with the course overall but also, somewhat wise mentally, emotionally and spiritually.",
  },
  {
    id: 82,
    name: "Ishika Nigam",
    image: "/success-stories/image-whatsapp-image-2023-09-05-at-3.10.29-pmsdfghjkl-1693906908.jpeg",
    description:
      "The learning process was amazing and also enjoyable. Various resources shared by the Trainers, discussions of Case studies, providing creative participation, techniques etc. Gave in depth understanding about the concepts and how to connect and applying the real world.",
  },
];
