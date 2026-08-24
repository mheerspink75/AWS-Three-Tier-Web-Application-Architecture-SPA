import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';

export default function Conclusion() {
  return (
    <section id="conclusion" className="section-container">
      <div className="conclusion-box-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
          <Award size={26} color="var(--aws-orange)" />
          <h3 style={{ margin: 0 }}>Architecture Summary &amp; Well-Architected Alignment</h3>
        </div>
        <p>
          This design implements an enterprise-grade, highly available, scalable, and secure AWS three-tier architecture. The solution uses Amazon Route 53, Elastic Load Balancing, Amazon EC2 Auto Scaling, Amazon RDS MySQL Multi-AZ, and Amazon VPC networking components to provide a production-ready cloud architecture that aligns with the AWS Well-Architected Framework principles while satisfying all project and capstone requirements.
        </p>
      </div>
    </section>
  );
}
