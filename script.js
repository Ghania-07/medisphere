(() => {
  "use strict";

  const STORAGE_KEY = "medisphere-doctors-v4";
  const AUTH_KEY = "medisphere-admin-session";
  const ALLOWED_CITIES = [
    "Faisalabad", "Islamabad", "Karachi", "Lahore",
    "Multan", "Peshawar", "Rawalpindi"
  ];

  const seedDoctors = [
    {
      id: 1, city: "Islamabad", field: "Cardiology", name: "Dr. Saeed Ullah Shah",
      qualifications: "MBBS, FCPS (Cardiology), MRCP (UK)", experience: 25,
      hospital: "Shifa International Hospital", area: "H-8/4",
      timing: "Mon-Sat 09:30 AM - 04:00 PM", top: true,
      photo: "https://shifa.com.pk/wp-content/uploads/2024/08/dr-saeedullah-shah.jpg"
    },
    {
      id: 2, city: "Islamabad", field: "Cardiology", name: "Dr. Omar Idris Mufti",
      qualifications: "MBBS, FCPS (Cardiology)", experience: 12,
      hospital: "Maroof International Hospital", area: "F-10 Markaz",
      timing: "Mon-Fri 11:00 AM - 03:00 PM", top: false,
      photo: "https://maroof.com.pk/wp-content/uploads/2024/05/dr-omar-idris-mufti.jpg"
    },
    {
      id: 3, city: "Islamabad", field: "Dermatology", name: "Dr. Tahir Kamal",
      qualifications: "MBBS, MCPS, FCPS (Dermatology)", experience: 30,
      hospital: "Maroof International Hospital", area: "F-10 Markaz",
      timing: "Mon-Sat 11:00 AM - 03:00 PM", top: true,
      photo: "https://maroof.com.pk/wp-content/uploads/2024/05/dr-tahir-kamal.jpg"
    },
    {
      id: 4, city: "Islamabad", field: "Neurology", name: "Dr. Arsalan Ahmad",
      qualifications: "MBBS, FCPS (Neurology)", experience: 25,
      hospital: "Shifa International Hospital", area: "H-8/4",
      timing: "Mon-Thu 09:30 AM - 01:30 PM", top: true,
      photo: "https://shifa.com.pk/wp-content/uploads/2024/08/dr-arsalan-ahmad.jpg"
    },
    {
      id: 5, city: "Islamabad", field: "Orthopedics", name: "Dr. Sohail Rehman",
      qualifications: "MBBS, FCPS (Orthopedics)", experience: 18,
      hospital: "Saeed International Hospital", area: "Islamabad",
      timing: "Tue-Sat 02:00 PM - 06:00 PM", top: true,
      photo: "https://saeedhospital.com.pk/wp-content/uploads/2024/05/dr-sohail-rehman.jpg"
    },
    {
      id: 6, city: "Lahore", field: "Dermatology", name: "Dr. Wajieha Saeed",
      qualifications: "MBBS, FCPS (Dermatology)", experience: 16,
      hospital: "Enhance Derma & Laser Clinic", area: "Cavalry Ground",
      timing: "Mon-Sat 12:00 PM - 05:00 PM", top: true,
      photo: "https://enhancederma.com/wp-content/uploads/2024/05/dr-wajieha-saeed.jpg"
    },
    {
      id: 7, city: "Lahore", field: "Dermatology", name: "Assoc. Prof. Dr. Talat Masood Akbar",
      qualifications: "MBBS, FCPS (Dermatology)", experience: 19,
      hospital: "Farooq Hospital", area: "DHA Lahore",
      timing: "Mon-Fri 03:00 PM - 07:00 PM", top: false,
      photo: "https://farooqhospital.com.pk/wp-content/uploads/2024/05/dr-talat-masood-akbar.jpg"
    },
    {
      id: 8, city: "Lahore", field: "Pediatrics", name: "Dr. Ibrahim Yusuf",
      qualifications: "MBBS, FCPS (Pediatrics)", experience: 20,
      hospital: "Hameed Latif Hospital", area: "Garden Town",
      timing: "Mon-Sat 10:00 AM - 02:00 PM", top: true,
      photo: "https://hameedlatifhospital.com/wp-content/uploads/2024/05/dr-ibrahim-yusuf.jpg"
    },
    {
      id: 9, city: "Karachi", field: "Neurology", name: "Dr. Arshad Mehmood",
      qualifications: "MBBS, FCPS (Neurology)", experience: 14,
      hospital: "Aga Khan University Hospital", area: "Stadium Road",
      timing: "Mon-Fri 09:00 AM - 01:00 PM", top: true,
      photo: "https://www.aku.edu/pakistan/doctors/PublishingImages/dr-arshad-mehmood.jpg"
    },
    {
      id: 10, city: "Karachi", field: "Dermatology", name: "Dr. Khadija Malik",
      qualifications: "MBBS, FCPS (Dermatology)", experience: 16,
      hospital: "South City Hospital", area: "Clifton",
      timing: "Tue-Sat 11:00 AM - 04:00 PM", top: true,
      photo: "https://southcityhospital.org/wp-content/uploads/2024/05/dr-khadija-malik.jpg"
    },
    {
      id: 11, city: "Islamabad", field: "Cardiology", name: "Dr. Zubair Khan",
      qualifications: "MBBS, FCPS", experience: 22,
      hospital: "Kulsum International Hospital", area: "Blue Area",
      timing: "Mon-Fri 05:00 PM - 08:00 PM", top: true,
      photo: "https://kulsum.com.pk/wp-content/uploads/2024/05/dr-zubair-khan.jpg"
    },
    {
      id: 12, city: "Islamabad", field: "Gynecology & Obstetrics", name: "Dr. Ayesha Siddiqui",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "Ali Medical Centre", area: "F-8 Markaz",
      timing: "Mon-Sat 11:00 AM - 02:30 PM", top: true,
      photo: "https://alimc.com.pk/wp-content/uploads/2024/05/dr-ayesha-siddiqui.jpg"
    },
    {
      id: 13, city: "Islamabad", field: "ENT Specialist", name: "Dr. Kamran Hameed",
      qualifications: "MBBS, FCPS", experience: 16,
      hospital: "Quaid-e-Azam International Hospital", area: "Golra Mor",
      timing: "Tue-Sat 03:00 PM - 06:00 PM", top: false,
      photo: "https://qaih.com.pk/wp-content/uploads/2024/05/dr-kamran-hameed.jpg"
    },
    {
      id: 14, city: "Rawalpindi", field: "Cardiology", name: "Dr. Tariq Mahmood",
      qualifications: "MBBS, FCPS, FRCP", experience: 28,
      hospital: "Armed Forces Institute of Cardiology (AFIC)", area: "Mall Road",
      timing: "Mon-Thu 04:00 PM - 07:00 PM", top: true,
      photo: "https://afic.gov.pk/wp-content/uploads/2024/05/dr-tariq-mahmood.jpg"
    },
    {
      id: 15, city: "Rawalpindi", field: "Pediatrics", name: "Dr. Nighat Yasmin",
      qualifications: "MBBS, FCPS", experience: 20,
      hospital: "Fauji Foundation Hospital", area: "Jhelum Road",
      timing: "Mon-Sat 10:00 AM - 01:30 PM", top: true,
      photo: "https://fauji.org.pk/wp-content/uploads/2024/05/dr-nighat-yasmin.jpg"
    },
    {
      id: 16, city: "Lahore", field: "Gastroenterology", name: "Dr. Salman Kazmi",
      qualifications: "MBBS, MRCP", experience: 19,
      hospital: "Doctors Hospital & Medical Centre", area: "Johar Town",
      timing: "Mon-Fri 05:00 PM - 08:30 PM", top: true,
      photo: "https://doctorshospital.com.pk/wp-content/uploads/2024/05/dr-salman-kazmi.jpg"
    },
    {
      id: 17, city: "Lahore", field: "Gynecology & Obstetrics", name: "Dr. Farah Naz",
      qualifications: "MBBS, FCPS", experience: 17,
      hospital: "Shaukat Khanum Memorial Hospital", area: "Johar Town",
      timing: "Tue-Sat 02:00 PM - 05:00 PM", top: false,
      photo: "https://shaukatkhanum.org.pk/wp-content/uploads/2024/05/dr-farah-naz.jpg"
    },
    {
      id: 18, city: "Karachi", field: "Orthopedics", name: "Dr. Zafar Iqbal",
      qualifications: "MBBS, FRCS", experience: 24,
      hospital: "Liaquat National Hospital", area: "Stadium Road",
      timing: "Mon-Wed-Fri 03:00 PM - 06:30 PM", top: true,
      photo: "https://lnh.edu.pk/wp-content/uploads/2024/05/dr-zafar-iqbal.jpg"
    },
    {
      id: 19, city: "Karachi", field: "Pediatrics", name: "Dr. Samina Qureshi",
      qualifications: "MBBS, DCH, FCPS", experience: 15,
      hospital: "Ziauddin Hospital", area: "Clifton",
      timing: "Tue-Sat 11:00 AM - 02:00 PM", top: false,
      photo: "https://ziauddin.edu.pk/wp-content/uploads/2024/05/dr-samina-qureshi.jpg"
    },
    {
      id: 20, city: "Peshawar", field: "Neurology", name: "Dr. Fazal-ur-Rehman",
      qualifications: "MBBS, FCPS", experience: 21,
      hospital: "Northwest General Hospital", area: "Hayatabad",
      timing: "Mon-Fri 12:00 PM - 04:00 PM", top: true,
      photo: "https://nwgh.pk/wp-content/uploads/2024/05/dr-fazal-ur-rehman.jpg"
    },
    {
      id: 21, city: "Multan", field: "Cardiology", name: "Dr. Kashif Ali",
      qualifications: "MBBS, FCPS", experience: 19,
      hospital: "Chaudhry Pervaiz Elahi Institute of Cardiology", area: "Multan",
      timing: "Mon-Sat 04:30 PM - 08:00 PM", top: true,
      photo: "https://cpic.edu.pk/wp-content/uploads/2024/05/dr-kashif-ali.jpg"
    },
    {
      id: 22, city: "Faisalabad", field: "Dermatology", name: "Dr. Rabia Anwar",
      qualifications: "MBBS, FCPS", experience: 14,
      hospital: "Faisalabad International Hospital", area: "Canal Road",
      timing: "Tue-Sat 11:30 AM - 03:30 PM", top: true,
      photo: "https://fih.com.pk/wp-content/uploads/2024/05/dr-rabia-anwar.jpg"
    },
    {
      id: 23, city: "Faisalabad", field: "Cardiology", name: "Dr. Muhammad Aslam",
      qualifications: "MBBS, FCPS, FRCP", experience: 25,
      hospital: "Faisalabad Institute of Cardiology", area: "Civil Lines",
      timing: "Mon-Thu 4 PM - 7:30 PM", top: false,
      photo: "https://fic.gov.pk/wp-content/uploads/2024/05/dr-muhammad-aslam.jpg"
    },
    {
      id: 24, city: "Faisalabad", field: "Cardiology", name: "Dr. Tariq Javed",
      qualifications: "MBBS, FCPS", experience: 22,
      hospital: "Allied Hospital & Mujahid Hospital", area: "Madina Town",
      timing: "Tue-Sat 5 PM - 8 PM", top: false,
      photo: "https://alliedhospital.gov.pk/wp-content/uploads/2024/05/dr-tariq-javed.jpg"
    },
    {
      id: 25, city: "Faisalabad", field: "Neurology", name: "Dr. Zahid Mahmood",
      qualifications: "MBBS, FCPS", experience: 21,
      hospital: "National Hospital", area: "Jinnah Colony",
      timing: "Mon-Fri 3 PM - 6:30 PM", top: false,
      photo: "https://nationalhospital.com.pk/wp-content/uploads/2024/05/dr-zahid-mahmood.jpg"
    },
    {
      id: 26, city: "Faisalabad", field: "Orthopedics", name: "Dr. Kamran Siddique",
      qualifications: "MBBS, FCPS, FRCS", experience: 23,
      hospital: "Mian Trust Hospital", area: "Susan Road",
      timing: "Mon-Sat 4 PM - 7:30 PM", top: false,
      photo: "https://miantrusthospital.com/wp-content/uploads/2024/05/dr-kamran-siddique.jpg"
    },
    {
      id: 27, city: "Faisalabad", field: "Pediatrics", name: "Dr. Bushra Khalid",
      qualifications: "MBBS, FCPS", experience: 19,
      hospital: "Children Hospital & Aziz Fatimah Hospital", area: "Gulistan Colony",
      timing: "Mon-Sat 10 AM - 2 PM", top: false,
      photo: "https://azizfatimahhospital.com/wp-content/uploads/2024/05/dr-bushra-khalid.jpg"
    },
    {
      id: 28, city: "Faisalabad", field: "Gynecology & Obstetrics", name: "Dr. Hina Tariq",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "Aziz Fatimah Hospital", area: "Gulistan Colony",
      timing: "Mon-Sat 11 AM - 2:30 PM", top: false,
      photo: "https://azizfatimahhospital.com/wp-content/uploads/2024/05/dr-hina-tariq.jpg"
    },
    {
      id: 29, city: "Faisalabad", field: "Gastroenterology", name: "Dr. Rizwan Ahmed",
      qualifications: "MBBS, FCPS, MRCP", experience: 20,
      hospital: "Sahara Medical Center", area: "People's Colony",
      timing: "Tue-Sat 5 PM - 8 PM", top: false,
      photo: "https://saharmedical.com.pk/wp-content/uploads/2024/05/dr-rizwan-ahmed.jpg"
    },
    {
      id: 30, city: "Faisalabad", field: "ENT Specialist", name: "Dr. Nadeem Akhtar",
      qualifications: "MBBS, FCPS", experience: 17,
      hospital: "Faisalabad Medical Center", area: "Jail Road",
      timing: "Mon-Fri 4 PM - 7 PM", top: false,
      photo: "https://fmc.com.pk/wp-content/uploads/2024/05/dr-nadeem-akhtar.jpg"
    },
    {
      id: 31, city: "Islamabad", field: "Dermatology", name: "Dr. Naila Jabeen",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "PAF Hospital", area: "E-9",
      timing: "Mon-Sat 10 AM - 1:30 PM", top: false,
      photo: "https://pafhospital.com.pk/wp-content/uploads/2024/05/dr-naila-jabeen.jpg"
    },
    {
      id: 32, city: "Islamabad", field: "Pediatrics", name: "Dr. Ejaz Ahmed Khan",
      qualifications: "MBBS, FCPS", experience: 22,
      hospital: "Shifa International Hospital", area: "H-8/4",
      timing: "Mon-Fri 9 AM - 1 PM", top: false,
      photo: "https://shifa.com.pk/wp-content/uploads/2024/05/dr-ejaz-ahmed-khan.jpg"
    },
    {
      id: 33, city: "Islamabad", field: "Gastroenterology", name: "Dr. Shahid Mahmood",
      qualifications: "MBBS, FCPS, MRCP", experience: 24,
      hospital: "Shifa International Hospital", area: "H-8/4",
      timing: "Mon-Fri 2 PM - 5 PM", top: false,
      photo: "https://shifa.com.pk/wp-content/uploads/2024/05/dr-shahid-mahmood.jpg"
    },
    {
      id: 34, city: "Karachi", field: "Cardiology", name: "Dr. Naeemul Haq",
      qualifications: "MBBS, FCPS, FRCP", experience: 26,
      hospital: "NICVD", area: "Rafiqui Shaheed Road",
      timing: "Mon-Thu 3 PM - 6:30 PM", top: false,
      photo: "https://nicvd.org/wp-content/uploads/2024/05/dr-naeemul-haq.jpg"
    },
    {
      id: 35, city: "Karachi", field: "Cardiology", name: "Dr. Farhan Siddiqui",
      qualifications: "MBBS, FCPS", experience: 20,
      hospital: "Aga Khan University Hospital", area: "Stadium Road",
      timing: "Tue-Sat 10 AM - 2 PM", top: false,
      photo: "https://www.aku.edu/pakistan/doctors/PublishingImages/dr-farhan-siddiqui.jpg"
    },
    {
      id: 36, city: "Karachi", field: "Gynecology & Obstetrics", name: "Dr. Sadia Hassan",
      qualifications: "MBBS, FCPS", experience: 19,
      hospital: "Aga Khan University Hospital", area: "Stadium Road",
      timing: "Tue-Sat 10 AM - 1:30 PM", top: false,
      photo: "https://www.aku.edu/pakistan/doctors/PublishingImages/dr-sadia-hassan.jpg"
    },
    {
      id: 37, city: "Karachi", field: "Gastroenterology", name: "Dr. Javed Iqbal",
      qualifications: "MBBS, FCPS, MRCP", experience: 23,
      hospital: "Patel Hospital", area: "Gulshan-e-Iqbal",
      timing: "Mon-Fri 4 PM - 7:30 PM", top: false,
      photo: "https://patelhospital.com.pk/wp-content/uploads/2024/05/dr-javed-iqbal.jpg"
    },
    {
      id: 38, city: "Karachi", field: "ENT Specialist", name: "Dr. Asim Raza",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "Liaquat National Hospital", area: "Stadium Road",
      timing: "Tue-Sat 2 PM - 5:30 PM", top: false,
      photo: "https://lnh.edu.pk/wp-content/uploads/2024/05/dr-asim-raza.jpg"
    },
    {
      id: 39, city: "Lahore", field: "Cardiology", name: "Dr. Bilal Ahmed",
      qualifications: "MBBS, FCPS, FRCP", experience: 27,
      hospital: "Punjab Institute of Cardiology", area: "Jail Road",
      timing: "Mon-Fri 4 PM - 7:30 PM", top: false,
      photo: "https://pic.edu.pk/wp-content/uploads/2024/05/dr-bilal-ahmed.jpg"
    },
    {
      id: 40, city: "Lahore", field: "Cardiology", name: "Dr. Adnan Malik",
      qualifications: "MBBS, FCPS", experience: 21,
      hospital: "Ittefaq Hospital", area: "Model Town",
      timing: "Mon-Sat 11 AM - 3 PM", top: false,
      photo: "https://ittefaqhospital.com/wp-content/uploads/2024/05/dr-adnan-malik.jpg"
    },
    {
      id: 41, city: "Lahore", field: "Neurology", name: "Dr. Mansoor Ali",
      qualifications: "MBBS, FCPS", experience: 23,
      hospital: "Doctors Hospital", area: "Johar Town",
      timing: "Mon-Thu 3 PM - 6:30 PM", top: false,
      photo: "https://doctorshospital.com.pk/wp-content/uploads/2024/05/dr-mansoor-ali.jpg"
    },
    {
      id: 42, city: "Lahore", field: "Orthopedics", name: "Dr. Imranullah Khan",
      qualifications: "MBBS, FCPS, FRCS", experience: 24,
      hospital: "Omar Hospital & Cardiac Centre", area: "Jail Road",
      timing: "Tue-Sat 5 PM - 8:30 PM", top: false,
      photo: "https://omarhospital.com/wp-content/uploads/2024/05/dr-imranullah-khan.jpg"
    },
    {
      id: 43, city: "Lahore", field: "ENT Specialist", name: "Dr. Hassan Tariq",
      qualifications: "MBBS, FCPS", experience: 19,
      hospital: "National Hospital & Medical Centre", area: "DHA",
      timing: "Mon-Sat 3 PM - 6:30 PM", top: false,
      photo: "https://nationalhospital.com.pk/wp-content/uploads/2024/05/dr-hassan-tariq.jpg"
    },
    {
      id: 44, city: "Multan", field: "Cardiology", name: "Dr. Tariq Aziz",
      qualifications: "MBBS, FCPS", experience: 21,
      hospital: "Multan Institute of Cardiology", area: "Cantt",
      timing: "Mon-Fri 3 PM - 6:30 PM", top: false,
      photo: "https://mic.edu.pk/wp-content/uploads/2024/05/dr-tariq-aziz.jpg"
    },
    {
      id: 45, city: "Multan", field: "Dermatology", name: "Dr. Mehwish Fatima",
      qualifications: "MBBS, FCPS", experience: 16,
      hospital: "City Hospital", area: "Nishtar Road",
      timing: "Tue-Sat 11 AM - 3 PM", top: false,
      photo: "https://cityhospitalmultan.com/wp-content/uploads/2024/05/dr-mehwish-fatima.jpg"
    },
    {
      id: 46, city: "Multan", field: "Neurology", name: "Dr. Sajjad Hussain",
      qualifications: "MBBS, FCPS", experience: 22,
      hospital: "Bakhtawar Amin Memorial Hospital", area: "Northern Bypass",
      timing: "Mon-Fri 2 PM - 5:30 PM", top: false,
      photo: "https://bakhtawaramin.com/wp-content/uploads/2024/05/dr-sajjad-hussain.jpg"
    },
    {
      id: 47, city: "Multan", field: "Orthopedics", name: "Dr. Faisal Mehmood",
      qualifications: "MBBS, FCPS, FRCS", experience: 24,
      hospital: "Mukhtar A. Sheikh Hospital", area: "Khanewal Road",
      timing: "Mon-Sat 4 PM - 7:30 PM", top: false,
      photo: "https://mashospital.com/wp-content/uploads/2024/05/dr-faisal-mehmood.jpg"
    },
    {
      id: 48, city: "Multan", field: "Pediatrics", name: "Dr. Usman Ghani",
      qualifications: "MBBS, FCPS", experience: 19,
      hospital: "Mukhtar A. Sheikh Hospital", area: "Khanewal Road",
      timing: "Mon-Fri 3:30 PM - 7 PM", top: false,
      photo: "https://mashospital.com/wp-content/uploads/2024/05/dr-usman-ghani.jpg"
    },
    {
      id: 49, city: "Multan", field: "Gynecology & Obstetrics", name: "Dr. Shumaila Raza",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "Bakhtawar Amin Medical Center", area: "Multan",
      timing: "Mon-Sat 11 AM - 2:30 PM", top: false,
      photo: "https://bakhtawaramin.com/wp-content/uploads/2024/05/dr-shumaila-raza.jpg"
    },
    {
      id: 50, city: "Multan", field: "Gastroenterology", name: "Dr. Aamir Shahzad",
      qualifications: "MBBS, FCPS, MRCP", experience: 20,
      hospital: "Nishtar Hospital & Medicare Clinic", area: "Abdali Road",
      timing: "Tue-Sat 5 PM - 8 PM", top: false,
      photo: "https://nishtarhospital.com/wp-content/uploads/2024/05/dr-aamir-shahzad.jpg"
    },
    {
      id: 51, city: "Multan", field: "ENT Specialist", name: "Dr. Khalid Mahmood",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "Fatima Medical Center", area: "Gulgasht Colony",
      timing: "Mon-Fri 4 PM - 7 PM", top: false,
      photo: "https://fatimamedical.com/wp-content/uploads/2024/05/dr-khalid-mahmood.jpg"
    },
    {
      id: 52, city: "Peshawar", field: "Cardiology", name: "Dr. Sajid Khan",
      qualifications: "MBBS, FCPS", experience: 22,
      hospital: "Rehman Medical Institute", area: "Hayatabad",
      timing: "Mon-Sat 2 PM - 6 PM", top: false,
      photo: "https://rmi.edu.pk/wp-content/uploads/2024/05/dr-sajid-khan.jpg"
    },
    {
      id: 53, city: "Peshawar", field: "Cardiology", name: "Dr. Haroon Rashid",
      qualifications: "MBBS, FCPS, FRCP", experience: 25,
      hospital: "Peshawar Institute of Cardiology", area: "Hayatabad",
      timing: "Mon-Fri 4 PM - 7:30 PM", top: false,
      photo: "https://pic.edu.pk/wp-content/uploads/2024/05/dr-haroon-rashid.jpg"
    },
    {
      id: 54, city: "Peshawar", field: "Dermatology", name: "Dr. Palwasha Khan",
      qualifications: "MBBS, FCPS", experience: 17,
      hospital: "Northwest General Hospital", area: "Hayatabad",
      timing: "Tue-Sat 11 AM - 3 PM", top: false,
      photo: "https://nwgh.pk/wp-content/uploads/2024/05/dr-palwasha-khan.jpg"
    },
    {
      id: 55, city: "Peshawar", field: "Orthopedics", name: "Dr. Tariq Afridi",
      qualifications: "MBBS, FCPS, FRCS", experience: 23,
      hospital: "Khyber Teaching Hospital & Clinic", area: "University Road",
      timing: "Mon-Sat 3:30 PM - 7 PM", top: false,
      photo: "https://kth.gov.pk/wp-content/uploads/2024/05/dr-tariq-afridi.jpg"
    },
    {
      id: 56, city: "Peshawar", field: "Pediatrics", name: "Dr. Yasir Arafat",
      qualifications: "MBBS, FCPS", experience: 19,
      hospital: "Rehman Medical Institute", area: "Hayatabad",
      timing: "Mon-Sat 10 AM - 2 PM", top: false,
      photo: "https://rmi.edu.pk/wp-content/uploads/2024/05/dr-yasir-arafat.jpg"
    },
    {
      id: 57, city: "Peshawar", field: "Gynecology & Obstetrics", name: "Dr. Gulalai Afridi",
      qualifications: "MBBS, FCPS", experience: 20,
      hospital: "Khyber Teaching Hospital", area: "University Road",
      timing: "Tue-Sat 10:30 AM - 2 PM", top: false,
      photo: "https://kth.gov.pk/wp-content/uploads/2024/05/dr-gulalai-afridi.jpg"
    },
    {
      id: 58, city: "Peshawar", field: "Gastroenterology", name: "Dr. Zia-ul-Haq",
      qualifications: "MBBS, FCPS, MRCP", experience: 22,
      hospital: "Lady Reading Hospital & Dabgari Clinic", area: "Peshawar",
      timing: "Mon-Fri 4 PM - 7:30 PM", top: false,
      photo: "https://lrh.gov.pk/wp-content/uploads/2024/05/dr-zia-ul-haq.jpg"
    },
    {
      id: 59, city: "Peshawar", field: "ENT Specialist", name: "Dr. Naeem Khan",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "Northwest General Hospital", area: "Hayatabad",
      timing: "Tue-Sat 2 PM - 5:30 PM", top: false,
      photo: "https://nwgh.pk/wp-content/uploads/2024/05/dr-naeem-khan.jpg"
    },
    {
      id: 60, city: "Rawalpindi", field: "Cardiology", name: "Dr. Naveed Akhtar",
      qualifications: "MBBS, FCPS", experience: 21,
      hospital: "Rawalpindi Institute of Cardiology", area: "Rawal Road",
      timing: "Mon-Sat 3 PM - 6:30 PM", top: false,
      photo: "https://ric.gov.pk/wp-content/uploads/2024/05/dr-naveed-akhtar.jpg"
    },
    {
      id: 61, city: "Rawalpindi", field: "Dermatology", name: "Dr. Saima Batool",
      qualifications: "MBBS, FCPS", experience: 17,
      hospital: "Hearts International Hospital", area: "Mall Road",
      timing: "Tue-Sat 11:30 AM - 3:30 PM", top: false,
      photo: "https://heartsinternationalhospital.com/wp-content/uploads/2024/05/dr-saima-batool.jpg"
    },
    {
      id: 62, city: "Rawalpindi", field: "Neurology", name: "Dr. Kamran Yousaf",
      qualifications: "MBBS, FCPS", experience: 22,
      hospital: "Fauji Foundation Hospital", area: "Jhelum Road",
      timing: "Mon-Fri 2 PM - 5:30 PM", top: false,
      photo: "https://fauji.org.pk/wp-content/uploads/2024/05/dr-kamran-yousaf.jpg"
    },
    {
      id: 63, city: "Rawalpindi", field: "Orthopedics", name: "Dr. Waqar Ahmed",
      qualifications: "MBBS, FCPS, FRCS", experience: 23,
      hospital: "Medicsi Clinic", area: "Murree Road",
      timing: "Mon-Fri 4:30 PM - 8 PM", top: false,
      photo: "https://medicsi.com.pk/wp-content/uploads/2024/05/dr-waqar-ahmed.jpg"
    },
    {
      id: 64, city: "Rawalpindi", field: "Gynecology & Obstetrics", name: "Dr. Shazia Parveen",
      qualifications: "MBBS, FCPS", experience: 19,
      hospital: "Holy Family Hospital & Safari Hospital", area: "Bahria Town",
      timing: "Mon-Sat 11 AM - 2:30 PM", top: false,
      photo: "https://holyfamilyhospital.gov.pk/wp-content/uploads/2024/05/dr-shazia-parveen.jpg"
    },
    {
      id: 65, city: "Rawalpindi", field: "Gastroenterology", name: "Dr. Mudassar Hussain",
      qualifications: "MBBS, FCPS, MRCP", experience: 21,
      hospital: "Bilal Hospital", area: "Satellite Town",
      timing: "Tue-Sat 4 PM - 7:30 PM", top: false,
      photo: "https://bilalhospital.com/wp-content/uploads/2024/05/dr-mudassar-hussain.jpg"
    },
    {
      id: 66, city: "Rawalpindi", field: "ENT Specialist", name: "Dr. Asif Mehmood",
      qualifications: "MBBS, FCPS", experience: 18,
      hospital: "Maryam Memorial Hospital", area: "Peshawar Road",
      timing: "Mon-Fri 3:30 PM - 6:30 PM", top: false,
      photo: "https://maryammemorialhospital.com/wp-content/uploads/2024/05/dr-asif-mehmood.jpg"
    }
  ];

  const elements = {
    cityFilter: document.getElementById("cityFilter"),
    fieldFilter: document.getElementById("fieldFilter"),
    doctorGrid: document.getElementById("doctorGrid"),
    resultCount: document.getElementById("resultCount"),
    emptyState: document.getElementById("emptyState"),
    loginButton: document.getElementById("loginButton"),
    logoutButton: document.getElementById("logoutButton"),
    loginModal: document.getElementById("loginModal"),
    closeLogin: document.getElementById("closeLogin"),
    loginForm: document.getElementById("loginForm"),
    loginError: document.getElementById("loginError"),
    adminDashboard: document.getElementById("adminDashboard"),
    doctorForm: document.getElementById("doctorForm"),
    showAddForm: document.getElementById("showAddForm"),
    cancelForm: document.getElementById("cancelForm"),
    adminDoctorList: document.getElementById("adminDoctorList")
  };

  let doctors = loadDoctors();

  function loadDoctors() {
    localStorage.removeItem("medisphere-doctors-v1");
    localStorage.removeItem("medisphere-doctors-v2");
    localStorage.removeItem("medisphere-doctors-v3");
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter(doctor =>
            ALLOWED_CITIES.includes(doctor.city)
          );
        }
      }
    } catch (error) {
      console.warn("Could not read saved doctors.", error);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedDoctors));
    return seedDoctors.map(doctor => ({ ...doctor }));
  }

  function saveDoctors() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doctors));
  }

  function renderCityFilter() {
    const selectedCity = elements.cityFilter.value;
    const cities = ALLOWED_CITIES.filter(city =>
      doctors.some(doctor => doctor.city === city)
    );

    elements.cityFilter.replaceChildren();
    const allCities = document.createElement("option");
    allCities.value = "";
    allCities.textContent = "All Cities";
    elements.cityFilter.append(allCities);

    cities.forEach(city => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      elements.cityFilter.append(option);
    });

    elements.cityFilter.value = cities.includes(selectedCity) ? selectedCity : "";
  }

  function renderFieldFilter() {
    const selectedCity = elements.cityFilter.value;
    const selectedField = elements.fieldFilter.value;
    const fields = [...new Set(doctors
      .filter(doctor => !selectedCity || doctor.city === selectedCity)
      .map(doctor => doctor.field))]
      .filter(Boolean)
      .sort((first, second) => first.localeCompare(second));

    elements.fieldFilter.replaceChildren();
    const allFields = document.createElement("option");
    allFields.value = "";
    allFields.textContent = "All Fields";
    elements.fieldFilter.append(allFields);

    fields.forEach(field => {
      const option = document.createElement("option");
      option.value = field;
      option.textContent = field;
      elements.fieldFilter.append(option);
    });

    elements.fieldFilter.value = fields.includes(selectedField) ? selectedField : "";
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function avatarDataUri(name, field) {
    const initials = name.replace(/^Assoc\.\s*Prof\.\s*/i, "")
      .replace(/^Dr\.\s*/i, "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0])
      .join("")
      .toUpperCase();
    const colors = {
      Cardiology: ["#0f766e", "#dff7f3"],
      Dermatology: ["#805ad5", "#f2eafe"],
      Neurology: ["#2563eb", "#e5efff"],
      Pediatrics: ["#d97706", "#fff2d6"],
      Orthopedics: ["#be123c", "#ffe4eb"],
      "Gynecology & Obstetrics": ["#db2777", "#fce7f3"],
      "ENT Specialist": ["#0891b2", "#cffafe"],
      Gastroenterology: ["#65a30d", "#ecfccb"]
    };
    const [background, foreground] = colors[field] || ["#0f766e", "#dff7f3"];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 700 700">
      <rect width="700" height="700" rx="48" fill="${foreground}"/>
      <circle cx="350" cy="280" r="154" fill="${background}" opacity=".14"/>
      <circle cx="350" cy="280" r="112" fill="${background}"/>
      <text x="350" y="314" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="90" font-weight="700">${initials}</text>
      <path d="M332 480h36v36h36v36h-36v36h-36v-36h-36v-36h36z" fill="${background}"/>
      <text x="350" y="630" text-anchor="middle" fill="${background}" font-family="Arial,sans-serif" font-size="34" font-weight="700">${field.toUpperCase()}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function filteredDoctors() {
    const city = elements.cityFilter.value;
    const field = elements.fieldFilter.value;
    return doctors.filter(doctor =>
      (!city || doctor.city === city) &&
      (!field || doctor.field === field)
    );
  }

  function renderDoctors() {
    const matches = filteredDoctors();
    elements.doctorGrid.innerHTML = matches.map(doctor => `
      <article class="doctor-card">
        <img class="doctor-photo" src="${escapeHtml(doctor.photo)}"
          alt="Portrait of ${escapeHtml(doctor.name)}"
          data-fallback="${escapeHtml(avatarDataUri(doctor.name, doctor.field))}"
          onerror="this.onerror=null;this.src=this.dataset.fallback">
        <div class="doctor-body">
          ${doctor.top ? '<span class="badge">Top Specialist</span>' : ""}
          <h3>${escapeHtml(doctor.name)}</h3>
          <p class="specialty">${escapeHtml(doctor.field)} · ${escapeHtml(doctor.city)}</p>
          <div class="meta">
            <div class="meta-row"><strong>Qualifications</strong><span>${escapeHtml(doctor.qualifications)}</span></div>
            <div class="meta-row"><strong>Experience</strong><span>${escapeHtml(doctor.experience)} years</span></div>
            <div class="meta-row"><strong>Hospital</strong><span>${escapeHtml(doctor.hospital)}, ${escapeHtml(doctor.area)}</span></div>
            <div class="meta-row"><strong>Timing</strong><span>${escapeHtml(doctor.timing)}</span></div>
          </div>
        </div>
      </article>
    `).join("");

    elements.resultCount.textContent = `${matches.length} doctor${matches.length === 1 ? "" : "s"}`;
    elements.emptyState.classList.toggle("hidden", matches.length !== 0);
  }

  function renderAdminList() {
    elements.adminDoctorList.innerHTML = doctors.map(doctor => `
      <div class="admin-row">
        <div>
          <strong>${escapeHtml(doctor.name)}</strong>
          <span>${escapeHtml(doctor.city)} · ${escapeHtml(doctor.field)} · ${escapeHtml(doctor.hospital)}</span>
        </div>
        <div class="row-actions">
          <button type="button" data-action="edit" data-id="${doctor.id}">Edit</button>
          <button type="button" class="delete-button" data-action="delete" data-id="${doctor.id}">Delete</button>
        </div>
      </div>
    `).join("");
  }

  function setAuthenticated(value) {
    if (value) sessionStorage.setItem(AUTH_KEY, "true");
    else sessionStorage.removeItem(AUTH_KEY);
    elements.loginButton.classList.toggle("hidden", value);
    elements.logoutButton.classList.toggle("hidden", !value);
    elements.adminDashboard.classList.toggle("hidden", !value);
    if (value) renderAdminList();
  }

  function openLogin() {
    elements.loginModal.classList.remove("hidden");
    elements.loginError.classList.add("hidden");
    document.getElementById("loginUsername").focus();
  }

  function closeLogin() {
    elements.loginModal.classList.add("hidden");
    elements.loginForm.reset();
  }

  function resetForm() {
    elements.doctorForm.reset();
    document.getElementById("doctorId").value = "";
    document.getElementById("formTitle").textContent = "Add a doctor";
    elements.doctorForm.classList.add("hidden");
  }

  function showForm(doctor = null) {
    elements.doctorForm.classList.remove("hidden");
    document.getElementById("formTitle").textContent = doctor ? "Edit doctor" : "Add a doctor";
    document.getElementById("doctorId").value = doctor ? doctor.id : "";
    document.getElementById("doctorCity").value = doctor?.city || "";
    document.getElementById("doctorField").value = doctor?.field || "";
    document.getElementById("doctorName").value = doctor?.name || "";
    document.getElementById("doctorQualifications").value = doctor?.qualifications || "";
    document.getElementById("doctorExperience").value = doctor?.experience || "";
    document.getElementById("doctorHospital").value = doctor?.hospital || "";
    document.getElementById("doctorArea").value = doctor?.area || "";
    document.getElementById("doctorTiming").value = doctor?.timing || "";
    document.getElementById("doctorPhoto").value = doctor?.photo || "";
    document.getElementById("doctorTop").checked = doctor?.top || false;
    elements.doctorForm.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function formDoctor() {
    return {
      id: Number(document.getElementById("doctorId").value) || Date.now(),
      city: document.getElementById("doctorCity").value,
      field: document.getElementById("doctorField").value,
      name: document.getElementById("doctorName").value.trim(),
      qualifications: document.getElementById("doctorQualifications").value.trim(),
      experience: Number(document.getElementById("doctorExperience").value),
      hospital: document.getElementById("doctorHospital").value.trim(),
      area: document.getElementById("doctorArea").value.trim(),
      timing: document.getElementById("doctorTiming").value.trim(),
      photo: document.getElementById("doctorPhoto").value.trim(),
      top: document.getElementById("doctorTop").checked
    };
  }

  elements.cityFilter.addEventListener("change", () => {
    renderFieldFilter();
    renderDoctors();
  });

  elements.fieldFilter.addEventListener("change", renderDoctors);
  elements.loginButton.addEventListener("click", openLogin);
  elements.closeLogin.addEventListener("click", closeLogin);
  elements.loginModal.addEventListener("click", event => {
    if (event.target === elements.loginModal) closeLogin();
  });

  elements.loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    if (username === "admin" && password === "medisphere123") {
      setAuthenticated(true);
      closeLogin();
      elements.adminDashboard.scrollIntoView({ behavior: "smooth" });
    } else {
      elements.loginError.classList.remove("hidden");
    }
  });

  elements.logoutButton.addEventListener("click", () => setAuthenticated(false));
  elements.showAddForm.addEventListener("click", () => showForm());
  elements.cancelForm.addEventListener("click", resetForm);

  elements.doctorForm.addEventListener("submit", event => {
    event.preventDefault();
    const updated = formDoctor();
    const existingIndex = doctors.findIndex(doctor => doctor.id === updated.id);
    if (existingIndex >= 0) doctors[existingIndex] = updated;
    else doctors.push(updated);
    saveDoctors();
    resetForm();
    renderCityFilter();
    renderFieldFilter();
    renderDoctors();
    renderAdminList();
  });

  elements.adminDoctorList.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === "edit") {
      showForm(doctors.find(doctor => doctor.id === id));
    } else if (button.dataset.action === "delete" &&
               window.confirm("Delete this doctor from Medisphere?")) {
      doctors = doctors.filter(doctor => doctor.id !== id);
      saveDoctors();
      renderCityFilter();
      renderFieldFilter();
      renderDoctors();
      renderAdminList();
    }
  });

  setAuthenticated(sessionStorage.getItem(AUTH_KEY) === "true");
  renderCityFilter();
  renderFieldFilter();
  renderDoctors();
})();
