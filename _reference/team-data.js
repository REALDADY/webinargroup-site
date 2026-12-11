
  (function() {
    // Sabhi members ka data aur unke full messages
    const teamMembers = [
      { 
        name: "Mr. Jamshid Mohsan", 
        role: "Founder and CEO", 
        img: "https://webinargroup.ae/wp-content/uploads/2026/07/Founder-and-CEO-Mr.-Jamhid-Mohsan.jpeg",
        message: "<p>“Welcome to Webinar Group. We started Webinar Group with an idea in mind: to build a company based on trust, quality and long-term relationships. These values are still at the core of our business. Guide every decision we make.</p><p>Today Webinar Group consists of three companies that work together to offer complete property solutions across the UAE. Our expertise in construction, premium finishing materials, real estate and property management allows us to provide a range of services that support every stage of a property's lifecycle. From building to improving and increasing its value.</p><p>We believe that a successful project starts with a foundation, not just in construction but also in integrity, good workmanship and teamwork. Whether we are building a development, supplying high-quality finishing solutions or managing valuable assets, our goal is the same: to deliver quality exceed expectations and build lasting partnerships with our clients.</p><p>At Webinar Group, we value trust above all else. It is built through the dedication of our team, our professionalism, expertise, and commitment to excellence, which continue to drive our success. As we look to the future, we remain focused on innovation, sustainable growth, and continuously improving industry standards. We are committed to creating value for our clients, partners, and the communities we serve. Thank you for choosing Webinar Group. We look forward to building the future with you.”</p>"
      },
      { 
        name: "Mr. Tabraiz Mohsan", 
        role: "General Manager", 
        img: "https://webinargroup.ae/wp-content/uploads/2026/07/General-Manager-Mr.-Tabraiz-Mohsan.jpeg",
        message: "<p>“At Webinar Group, our goal is to deliver on every commitment we make and create successful outcomes for our clients. Through careful planning, effective execution, and the dedication of our team, we provide reliable solutions across construction, premium finishing, and real estate services.</p><p>We understand that every project requires more than just expertise—it requires collaboration, attention to detail, and a clear understanding of our clients’ needs. By working closely with our clients, consultants, and partners, we ensure that every project is delivered with quality, precision, and professionalism while achieving the desired results.</p><p>As Webinar Group continues to grow, we remain focused on improving our capabilities, strengthening our relationships, and creating lasting value for our clients and partners. Our commitment to reliability, excellence, and customer satisfaction continues to guide the way we work and the standards we set for every project we undertake.”</p>"
      },
      { 
        name: "Ms. Rechel Macaraeg", 
        role: "Finance Manager", 
        img: "https://webinargroup.ae/wp-content/uploads/2026/07/Finance-Manager-Ms.-Rechel-Macaraeg.jpeg",
        message: "<p>“Strong financial management plays an important role in maintaining the stability and effectiveness of Webinar Group. Our focus is to ensure accurate financial reporting, responsible controls, and proper planning that support the company’s daily operations and long-term objectives.</p><p>By managing budgets carefully, monitoring resources, and reviewing financial performance, we provide clear insights that help the business make informed decisions, improve efficiency, and maintain financial discipline.</p><p>Through close collaboration with different departments, we continue to strengthen financial processes, promote accountability, and ensure that financial decisions are aligned with the company’s goals. Our commitment is to provide reliable financial support that contributes to the success of our teams, partners, and clients”</p>"
      },
      { 
        name: "Ms. Nafiya Farzana", 
        role: "HR and Procurement Manager", 
        img: "https://webinargroup.ae/wp-content/uploads/2026/07/HR-and-Procurement-Manager-Ms.-Nafiya-Farzana.jpeg",
        message: "<p>“Effective people management and strategic procurement are key to supporting the daily operations and long-term success of our organization. We focus on developing our employees, maintaining strong supplier relationships, and ensuring that resources are sourced and managed efficiently.</p><p>With a strong understanding of our teams’ and business needs, we help create better processes, improve productivity, and provide the right support for our employees to succeed. Through teamwork, responsible decision-making, and reliable partnerships, Webinar Group contributes to a more efficient and sustainable operation.”</p>"
      },
      { 
        name: "Ms. Joanna Ruth", 
        role: "Sales and Marketing Manager", 
        img: "https://webinargroup.ae/wp-content/uploads/2026/07/Sales-and-Marketing-Manager-Ms.-Joanna-Ruth.jpeg",
        message: "<p>“Our mission is to build meaningful relationships with our clients by understanding their needs, challenges, and goals. We aim to provide practical solutions that create lasting value and contribute to their success.</p><p>With open communication and market awareness, we identify opportunities, address client needs, and deliver solutions that align with their objectives. At Webinar Group, we believe strong relationships with our partners and clients are built on trust, clear communication, and a shared commitment to achieving successful results.”</p>"
      },
      { 
        name: "Mr. Amber Ali", 
        role: "Project Manager", 
        img: "https://webinargroup.ae/wp-content/uploads/2026/07/image-2262.png",
        message: "<p>“Successful projects are built through careful planning, effective coordination, and a strong commitment to quality. Our responsibility is to ensure that every project is executed with precision, from initial planning to final completion.</p><p>In collaboration with clients, consultants, engineers, and project teams, we focus on maintaining high standards of quality, safety, and efficiency while meeting project objectives and timelines.</p><p>With a commitment to excellence, attention to detail, and continuous improvement, Webinar Group strives to deliver projects that reflect professionalism, reliability, and lasting value.”</p>"
      },
      { 
        name: "Mr. Asjad Javed", 
        role: "Logistics Manager", 
        img: "https://webinargroup.ae/wp-content/uploads/2026/07/image-2261.png",
        message: "<p>“Efficient logistics plays a vital role in the successful delivery of every project and service. Our responsibility is to ensure that materials, equipment, and resources are managed effectively and coordinated to support smooth and timely operations.</p><p>Our approach is built on careful planning, effective coordination, and reliable logistics solutions that support project requirements while maintaining efficiency and quality throughout the process.</p><p>Collaboration with project teams, suppliers, and partners enables Webinar Group to establish a strong operational foundation that drives successful project execution and enhances client satisfaction.”</p>"
      }
    ];

    const container = document.getElementById('teamCarousel');
    const modal = document.getElementById('teamModal');
    const closeModalBtn = document.getElementById('closeModal');
    
    const modalName = document.getElementById('modalName');
    const modalRole = document.getElementById('modalRole');
    const modalMessage = document.getElementById('modalMessage');

    // Cards generator
    teamMembers.forEach((member, index) => {
      const card = document.createElement('div');
      card.className = 'wg-team-card';
      card.innerHTML = `
        <div class="wg-team-img-container">
          <img decoding="async" src="${member.img}" alt="${member.name}" class="wg-team-img">
        </div>
        <div class="wg-team-info">
          <div class="wg-team-name">${member.name}</div>
          <div class="wg-team-role">${member.role}</div>
        </div>
        <button class="wg-msg-btn" data-index="${index}">View Message</button>
      `;
      container.appendChild(card);
    });

    // Event Delegation: Button clicks handle karne ke liye
    container.addEventListener('click', function(e) {
      if(e.target && e.target.classList.contains('wg-msg-btn')) {
        const idx = e.target.getAttribute('data-index');
        const data = teamMembers[idx];
        
        // Popup data update
        modalName.innerText = data.name;
        modalRole.innerText = data.role;
        modalMessage.innerHTML = data.message;
        
        // Open Popup
        modal.classList.add('active');
      }
    });

    // Close Popup Function
    function closeTeamModal() {
      modal.classList.remove('active');
    }

    closeModalBtn.addEventListener('click', closeTeamModal);
    
    // Background overlay click par close ho jaye
    modal.addEventListener('click', function(e) {
      if(e.target === modal) {
        closeTeamModal();
      }
    });
  })();
