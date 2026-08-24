/**
 * AWS Three-Tier Architecture - Data Specification
 * Synchronized with AWS Well-Architected Framework Reference Design
 */

export const wellArchitectedPillars = [
  { id: 'ha', title: 'High Availability', icon: 'Shield', desc: 'Multi-AZ redundancy with automatic failover across all tiers' },
  { id: 'scaling', title: 'Dynamic Scalability', icon: 'TrendingUp', desc: 'Elastic compute scaling based on CloudWatch workload metrics' },
  { id: 'security', title: 'Least-Privilege Security', icon: 'Lock', desc: 'Zero-trust network segmentation and IAM instance profiles' },
  { id: 'ft', title: 'Automated Fault Tolerance', icon: 'Zap', desc: 'Self-healing compute and zero-downtime database replication' }
];

export const scenarioSteps = [
  { step: 1, title: 'Client Ingress', desc: 'Internet clients send HTTP/HTTPS requests to the web application domain name.' },
  { step: 2, title: 'Application Processing', desc: 'Application servers in private subnets process business logic and prepare database transactions.' },
  { step: 3, title: 'Database Query', desc: 'The compute tier queries the isolated Amazon RDS MySQL database over private subnets.' },
  { step: 4, title: 'Client Response', desc: 'The database returns data, and the application formats and delivers the response back to the client.' }
];

export const assignmentRequirements = [
  'Multi-AZ Amazon VPC (10.0.0.0/16)',
  'Public Subnets for Ingress Load Balancing',
  'Private Subnets for Application & DB Layers',
  'Elastic Load Balancing (Application Load Balancer)',
  'Amazon EC2 in an Auto Scaling Group',
  'Amazon RDS for MySQL with Multi-AZ Replication',
  'Defense-in-Depth Security Group Isolation',
  'Least-Privilege IAM Instance Profiles',
  'CloudWatch & CloudTrail Governance & Auditing',
  'NAT Gateway for Secure Outbound OS Updates'
];

export const nodeDetails = {
  'users': {
    id: 'users',
    title: 'Internet Clients / Users',
    category: 'External Traffic',
    tier: 'External / Edge',
    subnet: 'Public Internet (0.0.0.0/0)',
    sg: 'N/A',
    ports: 'HTTP (80), HTTPS (443)',
    role: 'Global end users making requests to the web application domain over standard HTTP/HTTPS protocols.'
  },
  'route53': {
    id: 'route53',
    title: 'Amazon Route 53',
    category: 'DNS & Traffic Routing',
    tier: 'Edge / Global DNS',
    subnet: 'Global Anycast Edge Network',
    sg: 'AWS Managed',
    ports: 'DNS (Port 53 UDP/TCP)',
    role: 'Provides high-availability DNS resolution with built-in health checks, directing traffic to the Application Load Balancer.'
  },
  'alb-a': {
    id: 'alb-a',
    title: 'Application Load Balancer (AZ-A)',
    category: 'Elastic Load Balancing',
    tier: 'Public Tier',
    subnet: 'Public Subnet A (10.0.1.0/24)',
    sg: 'ALB Security Group (Allow 80/443 from 0.0.0.0/0)',
    ports: 'HTTP (80), HTTPS (443)',
    role: 'Receives external web traffic, offloads SSL/TLS encryption, monitors backend health, and balances requests to EC2 instances.'
  },
  'alb-b': {
    id: 'alb-b',
    title: 'Application Load Balancer (AZ-B)',
    category: 'Elastic Load Balancing',
    tier: 'Public Tier',
    subnet: 'Public Subnet B (10.0.11.0/24)',
    sg: 'ALB Security Group (Allow 80/443 from 0.0.0.0/0)',
    ports: 'HTTP (80), HTTPS (443)',
    role: 'Multi-AZ load balancer endpoint in AZ-B ensuring continuous traffic distribution in the event of AZ disruptions.'
  },
  'ec2-1': {
    id: 'ec2-1',
    title: 'EC2 Web/App Server #1',
    category: 'Compute Tier',
    tier: 'Private Application Tier',
    subnet: 'Private App Subnet A (10.0.2.0/24)',
    sg: 'EC2 Security Group (Inbound ONLY from ALB SG)',
    ports: 'HTTP / App Port (8080)',
    role: 'Executes application business logic, processes client requests, and communicates securely with the backend MySQL database.'
  },
  'ec2-2': {
    id: 'ec2-2',
    title: 'EC2 Web/App Server #2',
    category: 'Compute Tier',
    tier: 'Private Application Tier',
    subnet: 'Private App Subnet B (10.0.12.0/24)',
    sg: 'EC2 Security Group (Inbound ONLY from ALB SG)',
    ports: 'HTTP / App Port (8080)',
    role: 'Redundant compute node in AZ-B managed by Auto Scaling Group to provide elasticity and seamless high availability.'
  },
  'asg': {
    id: 'asg',
    title: 'EC2 Auto Scaling Group (ASG)',
    category: 'Capacity Orchestration',
    tier: 'Cross-AZ Application Tier',
    subnet: 'Spans Private Subnets in AZ-A & AZ-B',
    sg: 'Applied to member EC2 instances',
    ports: 'Dynamic Instance Provisioning',
    role: 'Automatically monitors load metrics and provisions or terminates EC2 instances across AZ-A and AZ-B dynamically.'
  },
  'rds-primary': {
    id: 'rds-primary',
    title: 'Amazon RDS MySQL (Primary DB)',
    category: 'Database Tier',
    tier: 'Private Database Tier',
    subnet: 'Private DB Subnet A (10.0.3.0/24)',
    sg: 'RDS Security Group (MySQL 3306 ONLY from EC2 SG)',
    ports: 'MySQL (Port 3306)',
    role: 'Active read/write master database handling all transactions with automated snapshots and synchronous replication to Standby.'
  },
  'rds-standby': {
    id: 'rds-standby',
    title: 'Amazon RDS MySQL (Standby Replica)',
    category: 'Database Tier (Multi-AZ)',
    tier: 'Private Database Tier',
    subnet: 'Private DB Subnet B (10.0.13.0/24)',
    sg: 'RDS Security Group (MySQL 3306 ONLY from EC2 SG)',
    ports: 'MySQL (Port 3306 - Replication)',
    role: 'Synchronous standby replica in AZ-B ready for automatic failover with zero data loss if the primary instance fails.'
  },
  'nat-gw': {
    id: 'nat-gw',
    title: 'NAT Gateway',
    category: 'Networking & Egress',
    tier: 'Public Tier',
    subnet: 'Public Subnet A/B (10.0.1.0/24)',
    sg: 'Managed via VPC Route Tables',
    ports: 'Outbound HTTPS (443), HTTP (80)',
    role: 'Provides secure, one-way outbound internet connectivity for private EC2 instances to download OS patches without exposing private IPs.'
  },
  'iam-role': {
    id: 'iam-role',
    title: 'AWS IAM Instance Profiles',
    category: 'Security & Access Management',
    tier: 'Cross-Cutting Security',
    subnet: 'Global AWS Service',
    sg: 'IAM Least-Privilege Policies',
    ports: 'AWS SigV4 API',
    role: 'Delivers temporary, least-privilege security credentials to EC2 instances, eliminating hardcoded access keys in codebases.'
  },
  'cloudwatch': {
    id: 'cloudwatch',
    title: 'Amazon CloudWatch',
    category: 'Observability & Monitoring',
    tier: 'Cross-Cutting Monitoring',
    subnet: 'AWS CloudWatch Endpoint',
    sg: 'Internal AWS Integration',
    ports: 'Metrics & CloudWatch Logs',
    role: 'Collects metrics across EC2, ALB, and RDS, triggers scaling alarms, and maintains centralized application log retention.'
  },
  'cloudtrail': {
    id: 'cloudtrail',
    title: 'AWS CloudTrail',
    category: 'Auditing & Compliance',
    tier: 'Governance & Auditing',
    subnet: 'AWS Management Plane',
    sg: 'AWS Managed',
    ports: 'API Audit Logs',
    role: 'Continuously records and logs account activity and management API calls for security auditing, compliance, and forensics.'
  },
  'aws-backup': {
    id: 'aws-backup',
    title: 'AWS Backup',
    category: 'Disaster Recovery',
    tier: 'Centralized Backup',
    subnet: 'AWS Storage Infrastructure',
    sg: 'AWS Managed',
    ports: 'Automated Snapshot Schedules',
    role: 'Automates and centralizes backup policies, point-in-time recovery (PITR), and retention lifecycles across database volumes.'
  }
};

export const trafficSteps = [
  {
    step: 1,
    title: 'Client Accesses Web Application',
    desc: 'An internet client initiates an HTTP/HTTPS connection by navigating to the application domain name.',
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
    title: 'ALB Evaluates Health & Routes Request',
    desc: 'The ALB conducts health checks and routes the request across private subnets to a healthy EC2 instance in the Auto Scaling Group.',
    activeNodes: ['alb-a', 'ec2-1', 'asg'],
    tierName: 'Public → Private Subnet Bridge',
    protocol: 'HTTP Forwarding'
  },
  {
    step: 5,
    title: 'EC2 Server Processes Application Logic',
    desc: 'The selected EC2 web/app server executes the application code, processes business logic, and prepares the database query.',
    activeNodes: ['ec2-1'],
    tierName: 'Private Application Tier',
    protocol: 'Application Business Logic'
  },
  {
    step: 6,
    title: 'Application Queries RDS MySQL Database',
    desc: 'The EC2 application connects securely over the private database subnet to query the Amazon RDS MySQL primary instance on Port 3306.',
    activeNodes: ['ec2-1', 'rds-primary'],
    tierName: 'App → Database Tier',
    protocol: 'MySQL (Port 3306)'
  },
  {
    step: 7,
    title: 'Primary Database Returns Result Set',
    desc: 'The primary MySQL database executes the transaction and returns the requested data records back to the EC2 application.',
    activeNodes: ['rds-primary', 'ec2-1'],
    tierName: 'Private Database Tier',
    protocol: 'SQL Result Set'
  },
  {
    step: 8,
    title: 'EC2 Formats the Response Payload',
    desc: 'The EC2 application formats the retrieved database records into the proper response payload (JSON/HTML) for the client.',
    activeNodes: ['ec2-1'],
    tierName: 'Private Application Tier',
    protocol: 'Response Formatting'
  },
  {
    step: 9,
    title: 'Response Returned Through ALB',
    desc: 'The formatted response travels back through the Application Load Balancer to ensure secure, managed egress.',
    activeNodes: ['ec2-1', 'alb-a'],
    tierName: 'Private → Public Egress',
    protocol: 'HTTP/HTTPS Stream'
  },
  {
    step: 10,
    title: 'Client Receives Final Data Response',
    desc: 'The client receives the completed HTTP 200 response from the web application, finishing the end-to-end 3-tier cycle.',
    activeNodes: ['alb-a', 'users'],
    tierName: 'Client Delivery',
    protocol: '200 OK HTTP Response'
  }
];

export const awsServices = [
  {
    id: 'route53',
    name: 'Amazon Route 53',
    category: 'DNS & Global Routing',
    icon: 'Globe',
    color: '#ff9900',
    description: 'Provides highly available, scalable cloud DNS web services and health monitoring that direct internet traffic to the load balancers.',
    benefits: [
      'Highly available and scalable global DNS',
      'Low-latency anycast request routing',
      'Automated health checks and failover routing'
    ]
  },
  {
    id: 'alb',
    name: 'Elastic Load Balancing (ALB)',
    category: 'Traffic Distribution & SSL',
    icon: 'Scale',
    color: '#00a4e4',
    description: 'Distributes incoming HTTP/HTTPS traffic across multiple EC2 instances across multiple Availability Zones to ensure high availability.',
    benefits: [
      'High availability and seamless load distribution',
      'Target group health checks removing failed instances',
      'TLS termination, HTTP/2 support, and path routing'
    ]
  },
  {
    id: 'vpc',
    name: 'Amazon VPC',
    category: 'Network Isolation & Security',
    icon: 'Shield',
    color: '#38b449',
    description: 'Provides isolated virtual cloud networks with segregated public and private subnets, granular route tables, and network security barriers.',
    benefits: [
      'Multi-tier network segmentation across public/private subnets',
      'Granular Security Group and Network ACL access controls',
      'Complete network isolation from other cloud tenants'
    ]
  },
  {
    id: 'ec2',
    name: 'Amazon EC2',
    category: 'Elastic Compute Resources',
    icon: 'Server',
    color: '#ff9900',
    description: 'Hosts the application server runtime and processes business transactions securely within private application subnets.',
    benefits: [
      'Flexible, customizable compute capacity',
      'Stateless execution supporting horizontal elasticity',
      'Multi-AZ deployments for elevated fault tolerance'
    ]
  },
  {
    id: 'asg',
    name: 'Auto Scaling Group (ASG)',
    category: 'Elastic Capacity Automation',
    icon: 'TrendingUp',
    color: '#8c4fff',
    description: 'Monitors workload metrics and automatically adjusts EC2 instance counts up or down to match real-time application traffic.',
    benefits: [
      'Dynamic horizontal scaling based on metric thresholds',
      'Automatic replacement of degraded or terminated instances',
      'Balanced multi-AZ instance distribution for resilience'
    ]
  },
  {
    id: 'rds',
    name: 'Amazon RDS for MySQL',
    category: 'Managed Relational Database',
    icon: 'Database',
    color: '#2e8540',
    description: 'Provides a turnkey managed MySQL database engine that takes care of maintenance, patching, automated backups, and hardware provisioning.',
    benefits: [
      'Automated scheduled snapshots and point-in-time recovery',
      'Automatic software patching and OS maintenance',
      'Integrated CloudWatch metrics for IOPS and storage'
    ]
  },
  {
    id: 'rds-multiaz',
    name: 'RDS Multi-AZ Deployment',
    category: 'Zero-Downtime High Availability',
    icon: 'Zap',
    color: '#38b449',
    description: 'Synchronously replicates database transactions to a dedicated standby replica in a second Availability Zone (AZ-B).',
    benefits: [
      'Synchronous block-level replication with zero data loss',
      'Automatic failover in under 60 seconds during disruptions',
      'Endpoint DNS unchanged during failovers for zero app rewrites'
    ]
  }
];

export const securityGroupMatrix = [
  {
    name: 'ALB Security Group',
    tier: 'Public Tier',
    inbound: 'HTTPS (443), HTTP (80)',
    source: '0.0.0.0/0 (Internet)',
    destination: 'Public Subnet ALB Endpoints',
    purpose: 'Public ingress point; terminates SSL/TLS and enforces HTTPS.'
  },
  {
    name: 'EC2 App Security Group',
    tier: 'Private App Tier',
    inbound: 'Custom TCP / App Port (8080)',
    source: 'ALB Security Group ONLY',
    destination: 'Private App EC2 Instances',
    purpose: 'Accepts traffic strictly from ALB; isolated from internet.'
  },
  {
    name: 'RDS DB Security Group',
    tier: 'Private Database Tier',
    inbound: 'MySQL (3306)',
    source: 'EC2 Security Group ONLY',
    destination: 'Private RDS MySQL Instances',
    purpose: 'Restricts database connections strictly to application servers.'
  }
];

export const subnetTable = [
  { tier: 'Public', name: 'Public Subnet A', az: 'AZ-A', cidr: '10.0.1.0/24', route: '0.0.0.0/0 → IGW', publicIp: 'Yes' },
  { tier: 'Public', name: 'Public Subnet B', az: 'AZ-B', cidr: '10.0.11.0/24', route: '0.0.0.0/0 → IGW', publicIp: 'Yes' },
  { tier: 'App', name: 'Private App Subnet A', az: 'AZ-A', cidr: '10.0.2.0/24', route: '0.0.0.0/0 → NAT Gateway A', publicIp: 'No' },
  { tier: 'App', name: 'Private App Subnet B', az: 'AZ-B', cidr: '10.0.12.0/24', route: '0.0.0.0/0 → NAT Gateway B', publicIp: 'No' },
  { tier: 'Database', name: 'Private DB Subnet A', az: 'AZ-A', cidr: '10.0.3.0/24', route: 'Local VPC Only (10.0.0.0/16)', publicIp: 'No' },
  { tier: 'Database', name: 'Private DB Subnet B', az: 'AZ-B', cidr: '10.0.13.0/24', route: 'Local VPC Only (10.0.0.0/16)', publicIp: 'No' }
];

export const opsServices = [
  {
    id: 'cloudwatch',
    name: 'Amazon CloudWatch',
    icon: 'Activity',
    color: '#ff9900',
    title: 'Continuous Observability & Alarms',
    items: [
      'Monitors EC2 CPU utilization and memory metrics',
      'Tracks ALB request counts, latency, and 5xx errors',
      'Monitors RDS database IOPS, storage, and throughput',
      'Triggers automated Auto Scaling scaling policies'
    ]
  },
  {
    id: 'aws-backup',
    name: 'AWS Backup',
    icon: 'HardDrive',
    color: '#00a4e4',
    title: 'Centralized Disaster Recovery',
    items: [
      'Automated snapshot schedules for RDS & EBS volumes',
      'Continuous Point-in-Time Recovery (PITR)',
      'Configurable lifecycle compliance and retention policies',
      'Cross-region disaster recovery readiness'
    ]
  },
  {
    id: 'cloudtrail',
    name: 'AWS CloudTrail',
    icon: 'FileText',
    color: '#8c4fff',
    title: 'Governance & Security Auditing',
    items: [
      'Immutable audit log of all management console & API calls',
      'Tracks user identity, IP address, and timestamps',
      'Detects unauthorized architectural modifications',
      'Simplifies regulatory compliance reporting'
    ]
  },
  {
    id: 'nat-gw',
    name: 'NAT Gateway',
    icon: 'Wifi',
    color: '#38b449',
    title: 'Secure Outbound Egress',
    items: [
      'Provides outbound internet access for private EC2 instances',
      'Enables OS security updates and package installations',
      'Blocks all unsolicited incoming internet connections',
      'Fully managed, highly available AWS networking gateway'
    ]
  }
];
