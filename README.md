# AWS Three-Tier Web Application Architecture

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-success?style=for-the-badge&logo=github)](https://mheerspink75.github.io/AWS-Three-Tier-Web-Application-Architecture-SPA/)

[![AWS Well-Architected](https://img.shields.io/badge/AWS-Well--Architected-orange?logo=amazon-aws)](https://aws.amazon.com/architecture/well-architected/)
[![React 18](https://img.shields.io/badge/React-18.3-61dafb?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff?logo=vite)](https://vitejs.dev/)
[![Tier](https://img.shields.io/badge/Tier-3--Tier%20Multi--AZ-blue)](https://aws.amazon.com/vpc/)
[![Database](https://img.shields.io/badge/Database-RDS%20MySQL%20Multi--AZ-green?logo=mysql)](https://aws.amazon.com/rds/)

> **Live Interactive Application**: [https://mheerspink75.github.io/AWS-Three-Tier-Web-Application-Architecture-SPA/](https://mheerspink75.github.io/AWS-Three-Tier-Web-Application-Architecture-SPA/)

---

## Project Overview

This repository presents an enterprise reference architecture for a highly available, scalable, and secure **AWS Three-Tier Web Application**. The system accepts HTTP/HTTPS requests from internet clients, processes business logic on an elastic compute layer, queries an isolated relational MySQL database, and returns responses to clients.

The solution is built strictly according to the **AWS Well-Architected Framework**, incorporating multi-Availability Zone redundancy, automated horizontal scaling, zero-trust network segmentation, least-privilege identity access, and continuous observability.

An interactive Single Page React Application (SPA) is built with **Vite**, **React 18**, **Lucide Icons**, and a modern AWS-themed design system.

---

## Architecture Scenario

A modern web application handles fluctuating user traffic and executes dynamic database transactions:

1. **Client Ingress**: A client sends an HTTP/HTTPS request across the internet to the application domain.
2. **Traffic Distribution**: DNS resolves to an Application Load Balancer (ALB) that terminates SSL/TLS and routes requests to healthy backend instances.
3. **Application Compute**: Amazon EC2 instances in an Auto Scaling Group process business logic in private subnets.
4. **Database Operations**: The compute tier queries an isolated Amazon RDS for MySQL primary database.
5. **Data Retrieval**: The database executes the query and returns the transactional result set.
6. **Client Response**: The EC2 server formats the payload (JSON/HTML) and returns the response back through the ALB to the client.

---

## Reference Architecture Diagram

```text
                                Internet Clients
                                       │
                                 [HTTPS / 443]
                                       │
                                Amazon Route 53
                                       │
                        Application Load Balancer (ALB)
                                       │
  ┌────────────────────────────────────┼────────────────────────────────────┐
  │                                    │                                    │
  │                    Amazon VPC (10.0.0.0/16 Multi-AZ)                    │
  │                                    │                                    │
  ▼                                    │                                    ▼
┌──────────────────────────────────────┴──────────────────────────────────────┐
│  Availability Zone A (AZ-A)             Availability Zone B (AZ-B)          │
│                                                                             │
│  ┌──────────────────────────────┐        ┌──────────────────────────────┐  │
│  │   Public Subnet A            │        │   Public Subnet B            │  │
│  │   CIDR: 10.0.1.0/24          │        │   CIDR: 10.0.11.0/24         │  │
│  │   • ALB Endpoint (AZ-A)      │        │   • ALB Endpoint (AZ-B)      │  │
│  │   • NAT Gateway              │        │   • Redundant Egress         │  │
│  └──────────────┬───────────────┘        └──────────────┬───────────────┘  │
│                 │                                       │                   │
│  ═══════════════╪═══════════════════════════════════════╪═════════════════  │
│                 │      Private Application Subnets      │                   │
│  ═══════════════╪═══════════════════════════════════════╪═════════════════  │
│                 │                                       │                   │
│  ┌──────────────▼───────────────┐        ┌──────────────▼───────────────┐  │
│  │   Private App Subnet A       │        │   Private App Subnet B       │  │
│  │   CIDR: 10.0.2.0/24          │        │   CIDR: 10.0.12.0/24         │  │
│  │   • EC2 Web/App Instance #1  │◄──────►│   • EC2 Web/App Instance #2  │  │
│  │   • App Security Group       │  ASG   │   • App Security Group       │  │
│  └──────────────┬───────────────┘  Sync  └──────────────┬───────────────┘  │
│                 │                                       │                   │
│  ═══════════════╪═══════════════════════════════════════╪═════════════════  │
│                 │        Private Database Subnets       │                   │
│  ═══════════════╪═══════════════════════════════════════╪═════════════════  │
│                 │                                       │                   │
│  ┌──────────────▼───────────────┐        ┌──────────────▼───────────────┐  │
│  │   Private DB Subnet A        │        │   Private DB Subnet B        │  │
│  │   CIDR: 10.0.3.0/24          │        │   CIDR: 10.0.13.0/24         │  │
│  │   • Amazon RDS MySQL Primary │───────►│   • Synchronous Standby      │  │
│  │     (Active Read/Write)      │  Sync  │     (Passive Replica)        │  │
│  └──────────────────────────────┘        └──────────────────────────────┘  │
│                                                                             │
│                  ⚡ Automatic Multi-AZ Failover & Replication                │
└─────────────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════════════
                             Supporting Services
═══════════════════════════════════════════════════════════════════════════════
 • AWS Identity & Access Management (IAM Instance Profiles)
 • Security Groups (Stateful tier-to-tier isolation)
 • Amazon CloudWatch (Metrics, Logs, Dashboard & Auto Scaling Alarms)
 • AWS CloudTrail (Immutable API governance & security event auditing)
 • AWS Backup (Automated snapshots, PITR, retention policies)
 • NAT Gateway (Secure outbound-only internet access for OS patches)
```

---

## VPC & Subnet Network Layout

| Tier | Subnet Name | Availability Zone | CIDR Block | Route Table Destination | Public IP Assigned |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Public** | Public Subnet A | AZ-A | `10.0.1.0/24` | `0.0.0.0/0` → Internet Gateway (IGW) | Yes |
| **Public** | Public Subnet B | AZ-B | `10.0.11.0/24` | `0.0.0.0/0` → Internet Gateway (IGW) | Yes |
| **App** | Private App Subnet A | AZ-A | `10.0.2.0/24` | `0.0.0.0/0` → NAT Gateway A | No |
| **App** | Private App Subnet B | AZ-B | `10.0.12.0/24` | `0.0.0.0/0` → NAT Gateway B | No |
| **Database** | Private DB Subnet A | AZ-A | `10.0.3.0/24` | Local VPC Only (`10.0.0.0/16`) | No |
| **Database** | Private DB Subnet B | AZ-B | `10.0.13.0/24` | Local VPC Only (`10.0.0.0/16`) | No |

---

## AWS Services & Selection Rationale

### 1. Amazon Route 53
- **Role**: Global DNS resolution and health routing.
- **Architectural Benefits**:
  - Highly available, globally distributed anycast DNS network.
  - Automatic DNS failover and low-latency global routing.
  - Built-in endpoint health checking before routing traffic to load balancers.

### 2. Elastic Load Balancing (Application Load Balancer)
- **Role**: Layer 7 traffic routing and SSL/TLS termination.
- **Architectural Benefits**:
  - High availability across multiple Availability Zones.
  - Intelligent health checks removing unhealthy EC2 instances automatically.
  - Native support for sticky sessions, TLS offloading, and HTTP/2.
  - Seamless integration with Auto Scaling Groups.

### 3. Amazon Virtual Private Cloud (VPC)
- **Role**: Isolated virtual network boundary.
- **Architectural Benefits**:
  - Strict network segmentation separating public ingress from private compute/data layers.
  - Granular control over route tables, Network ACLs, and Security Groups.
  - Complete isolation from other tenant networks.

### 4. Amazon Elastic Compute Cloud (EC2)
- **Role**: Application and API server hosting.
- **Architectural Benefits**:
  - Flexible compute capacity configured via Launch Templates.
  - Stateless architecture allowing instances to be provisioned or terminated dynamically.
  - Enhanced networking capabilities for low-latency database queries.

### 5. EC2 Auto Scaling Group (ASG)
- **Role**: Dynamic capacity management and self-healing.
- **Architectural Benefits**:
  - Automatically scales instances up or down based on CloudWatch CPU/traffic metric alarms.
  - Replaces degraded or unresponsive instances automatically.
  - Distributes instances evenly across AZ-A and AZ-B for maximum fault tolerance.

### 6. Amazon Relational Database Service (RDS) for MySQL
- **Role**: Managed relational transactional storage.
- **Architectural Benefits**:
  - Automated point-in-time backups, OS patching, and engine maintenance.
  - Storage Auto-Scaling to seamlessly handle database growth.
  - Native integration with Amazon CloudWatch for IOPS, latency, and throughput metrics.

### 7. Amazon RDS Multi-AZ Deployment
- **Role**: High-availability database architecture.
- **Architectural Benefits**:
  - Synchronous block-level replication to a dedicated standby instance in AZ-B.
  - Automatic, zero-data-loss failover in typically under 60 seconds if AZ-A is disrupted.
  - Database endpoint DNS remains unchanged during failover, requiring no code modifications.

---

## 10-Step Request & Traffic Flow

```mermaid
sequenceDiagram
    autonumber
    actor Client as Internet Client
    participant R53 as Amazon Route 53
    participant ALB as Application Load Balancer
    participant EC2 as EC2 App Instance (Private Subnet)
    participant RDS as Amazon RDS MySQL (Primary)

    Client->>R53: 1. Request DNS resolution for app domain
    R53-->>Client: 2. Return ALB public endpoint IP addresses
    Client->>ALB: 3. Send HTTPS GET/POST request (Port 443)
    ALB->>EC2: 4. Evaluate health & forward request across private subnet
    Note over EC2: 5. Execute business logic & prepare SQL query
    EC2->>RDS: 6. Send SQL query over private DB subnet (Port 3306)
    RDS-->>EC2: 7. Execute transaction & return query result set
    Note over EC2: 8. Format payload into client response (JSON/HTML)
    EC2->>ALB: 9. Stream formatted HTTP response back through ALB
    ALB-->>Client: 10. Deliver finalized response payload to client
```

1. **Client Access**: Client initiates an HTTP/HTTPS connection to the application domain name.
2. **DNS Resolution**: Amazon Route 53 resolves the domain name to the ALB public IP addresses.
3. **ALB Ingress**: The Application Load Balancer receives the request across public subnets in AZ-A/AZ-B and terminates SSL/TLS.
4. **Target Routing**: The ALB selects a healthy EC2 instance in the Private Application Subnet using round-robin routing.
5. **Application Processing**: The EC2 instance receives the request, executes business logic, and constructs the database query.
6. **Database Query**: The EC2 instance queries the Amazon RDS MySQL primary instance over the Private DB Subnet on **Port 3306**.
7. **Data Retrieval**: The RDS Primary database executes the SQL transaction and returns the requested dataset.
8. **Response Formatting**: The EC2 application formats the data into the final HTTP response (JSON/HTML).
9. **Load Balancer Egress**: The EC2 instance transmits the response back through the ALB.
10. **Client Delivery**: The ALB delivers the complete HTTP 200 response to the client browser/application.

---

## Security Architecture & Access Control

### Defense-in-Depth Security Group Matrix

| Security Group | Inbound Rules | Outbound Rules | Security Principle |
| :--- | :--- | :--- | :--- |
| **ALB Security Group** | **HTTP (80)** from `0.0.0.0/0`<br>**HTTPS (443)** from `0.0.0.0/0` | All traffic to **EC2 Security Group** | Public entry point; enforces HTTPS encryption. |
| **EC2 App Security Group** | **Custom TCP (App Port 8080)** from **ALB Security Group** ONLY | **MySQL (3306)** to **RDS Security Group**<br>**HTTPS (443)** to NAT Gateway | Completely isolated from public internet; accepts traffic only from ALB. |
| **RDS DB Security Group** | **MySQL (3306)** from **EC2 Security Group** ONLY | None (or local VPC egress) | Strict database access; no external routing possible. |

### Identity & Access Management (IAM)
- **IAM Instance Profiles**: EC2 instances assume IAM roles for temporary, least-privilege credentials via AWS Security Token Service (STS).
- **No Hardcoded Credentials**: No static AWS access keys or secrets are stored in application source code or instance storage.
- **AWS Systems Manager (SSM)**: Server management is performed using AWS Systems Manager Session Manager, avoiding open SSH (Port 22) ports.

---

## Monitoring, Operations & Disaster Recovery

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                       Observability & Operations Stack                      │
├──────────────────────┬──────────────────────┬───────────────────────────────┤
│   Amazon CloudWatch  │      AWS Backup      │         AWS CloudTrail        │
├──────────────────────┼──────────────────────┼───────────────────────────────┤
│ • EC2 CPU & Memory   │ • Automated snapshot │ • Immutable API activity log  │
│ • ALB Latency & 5xx  │   schedules for RDS  │ • Security incident forensics │
│ • RDS IOPS & Storage │ • Point-in-Time      │ • Compliance & governance     │
│ • ASG Scaling Alarms │   Recovery (PITR)    │   auditing                    │
└──────────────────────┴──────────────────────┴───────────────────────────────┘
```

- **Amazon CloudWatch**: Gathers real-time performance metrics, aggregates application logs, and triggers automated scaling policies when CPU utilization exceeds target thresholds.
- **AWS Backup**: Enforces centralized, policy-driven backup schedules across RDS and EBS volumes with defined retention rules and cross-region disaster recovery support.
- **AWS CloudTrail**: Records all management console actions and API requests across all services for compliance, threat analysis, and operational auditing.
- **NAT Gateway**: Deployed in public subnets to provide secure, unidirectional outbound internet connectivity for private EC2 instances to download OS security patches and packages without exposing their private IPs.

---

## Project File Structure

```text
Capstone Project/
├── .github/
│   └── workflows/
│       └── deploy.yml         # Automated GitHub Actions build & deployment workflow
├── index.html                 # HTML5 entry point for Vite SPA
├── package.json               # React dependencies, scripts (dev, build, preview, deploy)
├── vite.config.js             # Vite configuration with React plugin and base path
├── src/
│   ├── main.jsx               # React DOM root entry point
│   ├── App.jsx                # Application root with shared state & scrollspy
│   ├── index.css              # AWS design system, dark mode & animations
│   ├── data/
│   │   └── architectureData.js# Structured datasets for nodes, traffic steps, & services
│   └── components/
│       ├── Navbar.jsx         # Sticky navigation with live status pill
│       ├── Hero.jsx           # Hero header with Well-Architected badge pills
│       ├── Overview.jsx       # 4-step request cycle & requirements checklist
│       ├── MultiAzArchitecture.jsx # Interactive multi-AZ blueprint & node inspector
│       ├── TrafficSimulator.jsx    # 10-step interactive request lifecycle stepper
│       ├── ServicesCatalog.jsx     # 7 core AWS services with architecture benefits
│       ├── SecurityArchitecture.jsx# Security groups matrix & IAM governance
│       ├── MonitoringOps.jsx  # CloudWatch, AWS Backup, CloudTrail, NAT Gateway
│       ├── Conclusion.jsx     # Architectural summary banner
│       └── Footer.jsx         # Course reference footer
└── README.md                  # Comprehensive architecture specification
```

---

## Running Locally & Deployment Guide

### Prerequisites
- Node.js (v18+) & npm

### Development Server
```bash
# Install dependencies
npm install

# Start local development server with hot reload
npm run dev
```

### Production Build
```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

### Deploying to GitHub Pages

#### Option A: Automated via GitHub Actions (Recommended)
1. Push this repository to GitHub (`git add .`, `git commit -m "Update React SPA"`, `git push origin main`).
2. Go to repository **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish the site.

#### Option B: Manual Deploy via `gh-pages`
```bash
npm run deploy
```
*In GitHub repository **Settings** > **Pages**, ensure the Source is set to **Deploy from a branch** with branch **`gh-pages`** (Folder: `/root`).*

---

## Interactive Dashboard Features

1. **Multi-AZ Blueprint**: Visualizes AZ-A and AZ-B across Public, Private App, and Private DB subnets.
2. **Tier Filtering**: Filter components by Public Subnet, App Subnet, DB Subnet, or Supporting Services.
3. **Component Inspector**: Click on any node to view Subnet CIDR, Security Group rules, open ports, and operational roles.
4. **10-Step Traffic Flow Simulator**: Step through or auto-play the full request lifecycle from client to RDS and back with real-time diagram highlighting.

---

## Conclusion

This three-tier reference architecture adheres to the core pillars of the **AWS Well-Architected Framework**:
- **Reliability**: Multi-AZ deployments with automatic RDS failover and self-healing Auto Scaling fleets.
- **Security**: Defense-in-depth isolation using public/private subnets, chained Security Groups, and IAM instance profiles.
- **Operational Excellence**: Continuous monitoring with CloudWatch, centralized backups, and CloudTrail auditing.
- **Performance Efficiency**: Elastic compute resources scaled dynamically behind an Application Load Balancer.