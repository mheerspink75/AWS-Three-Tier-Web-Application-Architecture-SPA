/**
 * AWS Three-Tier Architecture - Interactive Dashboard Logic
 * Synchronized with Capstone Project README.md
 */

document.addEventListener('DOMContentLoaded', () => {
  // Component Details Database
  const nodeDetails = {
    'users': {
      title: 'Internet Clients / Users',
      category: 'External Traffic',
      tier: 'Edge / External',
      subnet: 'N/A (Internet)',
      sg: 'N/A',
      ports: 'HTTP (80), HTTPS (443)',
      role: 'End users sending HTTP/HTTPS requests to the web application domain name.'
    },
    'route53': {
      title: 'Amazon Route 53',
      category: 'DNS & Global Routing',
      tier: 'Edge / Global DNS',
      subnet: 'Global AWS Edge Network',
      sg: 'AWS Managed',
      ports: 'DNS (Port 53 UDP/TCP)',
      role: 'Provides high-availability DNS resolution with built-in health checks, directing traffic to the Application Load Balancers.'
    },
    'alb-a': {
      title: 'Application Load Balancer (AZ-A)',
      category: 'Elastic Load Balancing',
      tier: 'Public Tier',
      subnet: 'Public Subnet A (AZ-A)',
      sg: 'ALB Security Group (Allow 80/443 from 0.0.0.0/0)',
      ports: '80 (HTTP) -> 443 (HTTPS)',
      role: 'Receives external web traffic, offloads SSL/TLS, conducts target health checks, and distributes requests to healthy EC2 instances.'
    },
    'alb-b': {
      title: 'Application Load Balancer (AZ-B)',
      category: 'Elastic Load Balancing',
      tier: 'Public Tier',
      subnet: 'Public Subnet B (AZ-B)',
      sg: 'ALB Security Group (Allow 80/443 from 0.0.0.0/0)',
      ports: '80 (HTTP) -> 443 (HTTPS)',
      role: 'Secondary endpoint for ALB in Availability Zone B providing multi-AZ fault tolerance and high availability.'
    },
    'ec2-1': {
      title: 'EC2 Web/App Instance #1',
      category: 'Compute Tier',
      tier: 'Private Application Tier',
      subnet: 'Private Subnet A (AZ-A)',
      sg: 'EC2 Security Group (Inbound traffic ONLY from ALB SG)',
      ports: 'HTTP / Application Port',
      role: 'Runs application logic, processes user requests, executes business rules, and communicates with the MySQL database.'
    },
    'ec2-2': {
      title: 'EC2 Web/App Instance #2',
      category: 'Compute Tier',
      tier: 'Private Application Tier',
      subnet: 'Private Subnet B (AZ-B)',
      sg: 'EC2 Security Group (Inbound traffic ONLY from ALB SG)',
      ports: 'HTTP / Application Port',
      role: 'Redundant application server in AZ-B managed by Auto Scaling Group for dynamic elasticity and seamless failover.'
    },
    'asg': {
      title: 'EC2 Auto Scaling Group (ASG)',
      category: 'Compute Orchestration',
      tier: 'Cross-AZ Application Tier',
      subnet: 'Spans Private Subnets in AZ-A & AZ-B',
      sg: 'Applies to member EC2 instances',
      ports: 'Dynamic Instance Provisioning',
      role: 'Monitors demand and automatically provisions or terminates EC2 instances across AZs to match real-time workload changes.'
    },
    'rds-primary': {
      title: 'Amazon RDS MySQL (Primary DB)',
      category: 'Database Tier',
      tier: 'Private Database Tier',
      subnet: 'Private DB Subnet A (AZ-A)',
      sg: 'RDS Security Group (Inbound MySQL 3306 ONLY from EC2 SG)',
      ports: 'MySQL Port 3306',
      role: 'Active read/write master database handling all transactions with automated backups and synchronous replication to Standby.'
    },
    'rds-standby': {
      title: 'Amazon RDS MySQL (Standby Replica)',
      category: 'Database Tier (Multi-AZ)',
      tier: 'Private Database Tier',
      subnet: 'Private DB Subnet B (AZ-B)',
      sg: 'RDS Security Group (Inbound MySQL 3306 ONLY from EC2 SG)',
      ports: 'MySQL Port 3306 (Replication Sync)',
      role: 'Synchronous standby replica in AZ-B ready for automatic failover without data loss if AZ-A experiences disruption.'
    },
    'nat-gw': {
      title: 'NAT Gateway',
      category: 'Networking & Egress',
      tier: 'Public Tier',
      subnet: 'Public Subnet A/B',
      sg: 'VPC Routing Table managed',
      ports: 'Outbound HTTPS/HTTP',
      role: 'Allows EC2 instances in private subnets to reach the internet for security patches and OS updates while blocking unsolicited inbound connections.'
    },
    'iam-role': {
      title: 'AWS Identity & Access Management (IAM)',
      category: 'Security & Governance',
      tier: 'Cross-Cutting Security',
      subnet: 'Global AWS Service',
      sg: 'IAM Policies / Least Privilege',
      ports: 'AWS API / SigV4',
      role: 'Assigns least-privilege IAM instance profiles to EC2 instances, eliminating the need to store long-term AWS credentials on servers.'
    },
    'cloudwatch': {
      title: 'Amazon CloudWatch',
      category: 'Observability & Monitoring',
      tier: 'Cross-Cutting Monitoring',
      subnet: 'AWS CloudWatch Endpoint',
      sg: 'Internal AWS Integration',
      ports: 'Standard Metrics & Logs',
      role: 'Collects metrics and logs for EC2 CPU utilization, ALB request counts/latencies, RDS IOPS, and triggers Auto Scaling alarms.'
    },
    'cloudtrail': {
      title: 'AWS CloudTrail',
      category: 'Auditing & Compliance',
      tier: 'Governance',
      subnet: 'AWS Management Plane',
      sg: 'AWS Managed',
      ports: 'API Call Audits',
      role: 'Continuously records account activity, tracking every API call made across EC2, RDS, VPC, and IAM for security audits.'
    },
    'aws-backup': {
      title: 'AWS Backup',
      category: 'Disaster Recovery',
      tier: 'Centralized Backup',
      subnet: 'AWS Storage Infrastructure',
      sg: 'AWS Managed',
      ports: 'Automated Snapshot Schedules',
      role: 'Automates and centralizes data protection, managing scheduled snapshots, point-in-time recovery, and compliance retention policies.'
    }
  };

  // 10-Step Traffic Flow Sequence from README.md
  const trafficSteps = [
    {
      step: 1,
      title: 'Client Accesses Web Application',
      desc: 'A client from the internet initiates an HTTP/HTTPS request by visiting the application domain name.',
      activeNodes: ['users'],
      tierName: 'External Client Tier',
      protocol: 'HTTPS / Port 443'
    },
    {
      step: 2,
      title: 'Route 53 DNS Resolution',
      desc: 'Amazon Route 53 resolves the application domain name and directs traffic to the Application Load Balancer endpoint.',
      activeNodes: ['users', 'route53'],
      tierName: 'DNS & Global Routing',
      protocol: 'DNS Query (Port 53)'
    },
    {
      step: 3,
      title: 'Traffic Reaches Application Load Balancer',
      desc: 'The request is received by the Application Load Balancer deployed across public subnets in multiple Availability Zones.',
      activeNodes: ['route53', 'alb-a', 'alb-b'],
      tierName: 'Public Subnet Tier',
      protocol: 'HTTPS / TLS Termination'
    },
    {
      step: 4,
      title: 'ALB Selects Healthy EC2 Instance',
      desc: 'The ALB conducts health checks and routes the request across private subnets to a healthy EC2 instance in the Auto Scaling Group.',
      activeNodes: ['alb-a', 'ec2-1', 'asg'],
      tierName: 'Public → Private Subnet Bridge',
      protocol: 'HTTP Forwarding'
    },
    {
      step: 5,
      title: 'EC2 Server Processes Application Request',
      desc: 'The selected EC2 web/app server executes the application code, processes business logic, and prepares the database query.',
      activeNodes: ['ec2-1'],
      tierName: 'Private Application Tier',
      protocol: 'Application Business Logic'
    },
    {
      step: 6,
      title: 'Application Queries RDS MySQL Database',
      desc: 'The EC2 application connects securely over the private database subnet to query the Amazon RDS MySQL primary instance.',
      activeNodes: ['ec2-1', 'rds-primary'],
      tierName: 'App → Database Tier',
      protocol: 'MySQL (Port 3306)'
    },
    {
      step: 7,
      title: 'Primary Database Returns Data',
      desc: 'The primary MySQL database executes the query and returns the requested data records back to the EC2 application.',
      activeNodes: ['rds-primary', 'ec2-1'],
      tierName: 'Private Database Tier',
      protocol: 'SQL Result Set'
    },
    {
      step: 8,
      title: 'EC2 Formats the Response',
      desc: 'The EC2 application formats the retrieved data into the proper response payload (JSON/HTML) for the client.',
      activeNodes: ['ec2-1'],
      tierName: 'Private Application Tier',
      protocol: 'Response Formatting'
    },
    {
      step: 9,
      title: 'Response Returned Through ALB',
      desc: 'The formatted response is passed back through the Application Load Balancer to ensure secure and managed egress.',
      activeNodes: ['ec2-1', 'alb-a'],
      tierName: 'Private → Public Egress',
      protocol: 'HTTP/HTTPS Stream'
    },
    {
      step: 10,
      title: 'Client Receives Requested Information',
      desc: 'The client receives the completed response from the web application, finishing the end-to-end 3-tier request cycle.',
      activeNodes: ['alb-a', 'users'],
      tierName: 'Client Delivery',
      protocol: '200 OK HTTP Response'
    }
  ];

  // DOM Elements
  const inspectorPanel = document.getElementById('inspectorPanel');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorCategory = document.getElementById('inspectorCategory');
  const inspectorTier = document.getElementById('inspectorTier');
  const inspectorSubnet = document.getElementById('inspectorSubnet');
  const inspectorSg = document.getElementById('inspectorSg');
  const inspectorPorts = document.getElementById('inspectorPorts');
  const inspectorRole = document.getElementById('inspectorRole');
  const closeInspectorBtn = document.getElementById('closeInspectorBtn');

  // Traffic Flow Stepper Elements
  const simStepNum = document.getElementById('simStepNum');
  const simStepTitle = document.getElementById('simStepTitle');
  const simStepDesc = document.getElementById('simStepDesc');
  const simTierChip = document.getElementById('simTierChip');
  const simProtocolChip = document.getElementById('simProtocolChip');
  const simProgressFill = document.getElementById('simProgressFill');
  const stepPillsContainer = document.getElementById('stepPillsContainer');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnAutoplay = document.getElementById('btnAutoplay');
  const btnReset = document.getElementById('btnReset');

  let currentStepIndex = 0;
  let autoplayInterval = null;

  // Initialize Component Inspector Click Handlers
  const interactiveNodes = document.querySelectorAll('.arch-node, .support-node');
  interactiveNodes.forEach(node => {
    node.addEventListener('click', () => {
      const nodeId = node.getAttribute('data-node-id');
      inspectNode(nodeId, node);
    });
  });

  function inspectNode(nodeId, element) {
    interactiveNodes.forEach(n => n.classList.remove('selected'));
    if (element) element.classList.add('selected');

    const data = nodeDetails[nodeId];
    if (!data) return;

    inspectorTitle.textContent = data.title;
    inspectorCategory.textContent = data.category;
    inspectorTier.textContent = data.tier;
    inspectorSubnet.textContent = data.subnet;
    inspectorSg.textContent = data.sg;
    inspectorPorts.textContent = data.ports;
    inspectorRole.textContent = data.role;

    inspectorPanel.classList.add('visible');
  }

  if (closeInspectorBtn) {
    closeInspectorBtn.addEventListener('click', () => {
      inspectorPanel.classList.remove('visible');
      interactiveNodes.forEach(n => n.classList.remove('selected'));
    });
  }

  // Tier Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      applyTierFilter(filter);
    });
  });

  function applyTierFilter(filter) {
    interactiveNodes.forEach(node => {
      const tierType = node.getAttribute('data-tier');
      if (filter === 'all' || tierType === filter) {
        node.style.opacity = '1';
        node.style.filter = 'none';
      } else {
        node.style.opacity = '0.25';
        node.style.filter = 'grayscale(80%)';
      }
    });
  }

  // Generate Step Pills
  trafficSteps.forEach((stepItem, idx) => {
    const pill = document.createElement('button');
    pill.className = `step-pill-btn ${idx === 0 ? 'active' : ''}`;
    pill.textContent = stepItem.step;
    pill.title = `Step ${stepItem.step}: ${stepItem.title}`;
    pill.addEventListener('click', () => {
      stopAutoplay();
      goToStep(idx);
    });
    stepPillsContainer.appendChild(pill);
  });

  function updateStepperUI() {
    const current = trafficSteps[currentStepIndex];
    simStepNum.textContent = current.step;
    simStepTitle.textContent = current.title;
    simStepDesc.textContent = current.desc;
    simTierChip.innerHTML = `Tier: <strong>${current.tierName}</strong>`;
    simProtocolChip.innerHTML = `Protocol: <strong>${current.protocol}</strong>`;

    // Update Progress Fill
    const progressPercent = ((currentStepIndex + 1) / trafficSteps.length) * 100;
    simProgressFill.style.width = `${progressPercent}%`;

    // Update Step Pills
    const pills = stepPillsContainer.querySelectorAll('.step-pill-btn');
    pills.forEach((pill, idx) => {
      pill.classList.remove('active', 'completed');
      if (idx === currentStepIndex) {
        pill.classList.add('active');
      } else if (idx < currentStepIndex) {
        pill.classList.add('completed');
      }
    });

    // Update Node Highlighting in Diagram
    interactiveNodes.forEach(node => node.classList.remove('highlighted'));
    current.activeNodes.forEach(nodeId => {
      const target = document.querySelector(`[data-node-id="${nodeId}"]`);
      if (target) {
        target.classList.add('highlighted');
      }
    });
  }

  function goToStep(index) {
    currentStepIndex = Math.max(0, Math.min(index, trafficSteps.length - 1));
    updateStepperUI();
  }

  function nextStep() {
    if (currentStepIndex < trafficSteps.length - 1) {
      goToStep(currentStepIndex + 1);
    } else {
      goToStep(0); // Loop back
    }
  }

  function prevStep() {
    if (currentStepIndex > 0) {
      goToStep(currentStepIndex - 1);
    }
  }

  function toggleAutoplay() {
    if (autoplayInterval) {
      stopAutoplay();
    } else {
      btnAutoplay.innerHTML = '❚❚ Pause Simulator';
      btnAutoplay.classList.add('btn-primary');
      btnAutoplay.classList.remove('btn-secondary');
      autoplayInterval = setInterval(() => {
        nextStep();
      }, 2500);
    }
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
      btnAutoplay.innerHTML = '▶ Auto-Play Flow';
      btnAutoplay.classList.remove('btn-primary');
      btnAutoplay.classList.add('btn-secondary');
    }
  }

  function resetFlow() {
    stopAutoplay();
    goToStep(0);
  }

  // Attach Event Listeners
  if (btnNext) btnNext.addEventListener('click', () => { stopAutoplay(); nextStep(); });
  if (btnPrev) btnPrev.addEventListener('click', () => { stopAutoplay(); prevStep(); });
  if (btnAutoplay) btnAutoplay.addEventListener('click', toggleAutoplay);
  if (btnReset) btnReset.addEventListener('click', resetFlow);

  // Initialize
  updateStepperUI();
});
