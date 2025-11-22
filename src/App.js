import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const DFDDiagram = () => {
  const [activeLevel, setActiveLevel] = useState('context');

  // Context Diagram (Level 0)
  const ContextDiagram = () => (
    <svg viewBox="0 0 1200 800" className="w-full h-auto border-2 border-gray-300 bg-white">
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#374151" />
        </marker>
      </defs>
      
      {/* Central Process */}
      <circle cx="600" cy="400" r="80" fill="#3b82f6" stroke="#1e40af" strokeWidth="3"/>
      <text x="600" y="395" textAnchor="middle" fill="white" fontWeight="bold" fontSize="16">0.0</text>
      <text x="600" y="415" textAnchor="middle" fill="white" fontSize="13">Online Shopping</text>
      <text x="600" y="430" textAnchor="middle" fill="white" fontSize="13">Portal</text>
      
      {/* External Entities */}
      <rect x="100" y="150" width="140" height="80" fill="white" stroke="#059669" strokeWidth="3"/>
      <text x="170" y="195" textAnchor="middle" fontWeight="bold" fontSize="14" fill="#059669">Customer</text>
      
      <rect x="960" y="150" width="140" height="80" fill="white" stroke="#059669" strokeWidth="3"/>
      <text x="1030" y="195" textAnchor="middle" fontWeight="bold" fontSize="14" fill="#059669">Admin</text>
      
      <rect x="100" y="550" width="140" height="80" fill="white" stroke="#059669" strokeWidth="3"/>
      <text x="170" y="585" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Payment</text>
      <text x="170" y="602" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Gateway</text>
      
      <rect x="960" y="550" width="140" height="80" fill="white" stroke="#059669" strokeWidth="3"/>
      <text x="1030" y="585" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Shipping</text>
      <text x="1030" y="602" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Provider</text>
      
      {/* Data Stores */}
      <rect x="350" y="100" width="180" height="50" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="350" y1="100" x2="350" y2="150" stroke="#dc2626" strokeWidth="2"/>
      <text x="440" y="130" textAnchor="middle" fontSize="12" fontWeight="bold">DS-Customer</text>
      
      <rect x="670" y="100" width="180" height="50" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="670" y1="100" x2="670" y2="150" stroke="#dc2626" strokeWidth="2"/>
      <text x="760" y="130" textAnchor="middle" fontSize="12" fontWeight="bold">DS-ProductCatalog</text>
      
      <rect x="350" y="650" width="180" height="50" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="350" y1="650" x2="350" y2="700" stroke="#dc2626" strokeWidth="2"/>
      <text x="440" y="680" textAnchor="middle" fontSize="12" fontWeight="bold">DS-Orders</text>
      
      <rect x="670" y="650" width="180" height="50" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="670" y1="650" x2="670" y2="700" stroke="#dc2626" strokeWidth="2"/>
      <text x="760" y="680" textAnchor="middle" fontSize="12" fontWeight="bold">DS-Payments</text>
      
      {/* Flows - Customer */}
      <path d="M 240 190 L 530 350" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="350" y="250" fontSize="10" fill="#374151">Browse/Search</text>
      
      <path d="M 530 370 L 240 210" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="350" y="290" fontSize="10" fill="#374151">Product Info</text>
      
      <path d="M 220 230 L 540 390" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="330" y="330" fontSize="10" fill="#374151">Order Request</text>
      
      <path d="M 540 410 L 220 250" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="330" y="360" fontSize="10" fill="#374151">Confirmation</text>
      
      {/* Flows - Admin */}
      <path d="M 960 200 L 670 370" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="820" y="270" fontSize="10" fill="#374151">Manage Products</text>
      
      <path d="M 670 390 L 960 220" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="820" y="310" fontSize="10" fill="#374151">Reports</text>
      
      {/* Flows - Payment Gateway */}
      <path d="M 240 560 L 530 440" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="330" y="490" fontSize="10" fill="#374151">Payment Result</text>
      
      <path d="M 540 450 L 240 580" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="330" y="530" fontSize="10" fill="#374151">Payment Request</text>
      
      {/* Flows - Shipping */}
      <path d="M 960 580 L 670 430" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="820" y="490" fontSize="10" fill="#374151">Shipping Status</text>
      
      <path d="M 680 440 L 960 590" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="820" y="530" fontSize="10" fill="#374151">Shipping Request</text>
      
      {/* Data Store Flows */}
      <path d="M 530 125 L 560 370" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 570 370 L 540 125" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 670 125 L 630 370" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 640 370 L 680 125" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 530 675 L 560 470" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 570 470 L 540 675" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 670 675 L 630 470" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 640 470 L 680 675" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
    </svg>
  );

  // Level 1 Diagram
  const Level1Diagram = () => (
    <svg viewBox="0 0 1400 1000" className="w-full h-auto border-2 border-gray-300 bg-white">
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#374151" />
        </marker>
      </defs>
      
      {/* Processes */}
      <circle cx="200" cy="200" r="60" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="200" y="195" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">1.0</text>
      <text x="200" y="210" textAnchor="middle" fill="white" fontSize="11">Customer</text>
      <text x="200" y="223" textAnchor="middle" fill="white" fontSize="11">Management</text>
      
      <circle cx="700" cy="200" r="60" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="700" y="195" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">2.0</text>
      <text x="700" y="210" textAnchor="middle" fill="white" fontSize="11">Product Catalog</text>
      <text x="700" y="223" textAnchor="middle" fill="white" fontSize="11">& Search</text>
      
      <circle cx="1200" cy="200" r="60" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="1200" y="195" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">3.0</text>
      <text x="1200" y="210" textAnchor="middle" fill="white" fontSize="11">Shopping Cart</text>
      <text x="1200" y="223" textAnchor="middle" fill="white" fontSize="11">Management</text>
      
      <circle cx="450" cy="500" r="60" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="450" y="495" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">4.0</text>
      <text x="450" y="510" textAnchor="middle" fill="white" fontSize="11">Checkout &</text>
      <text x="450" y="523" textAnchor="middle" fill="white" fontSize="11">Order Process</text>
      
      <circle cx="950" cy="500" r="60" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="950" y="495" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">5.0</text>
      <text x="950" y="510" textAnchor="middle" fill="white" fontSize="11">Payment</text>
      <text x="950" y="523" textAnchor="middle" fill="white" fontSize="11">Handling</text>
      
      <circle cx="700" cy="800" r="60" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="700" y="795" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">6.0</text>
      <text x="700" y="810" textAnchor="middle" fill="white" fontSize="11">Admin Mgmt</text>
      <text x="700" y="823" textAnchor="middle" fill="white" fontSize="11">& Verification</text>
      
      {/* External Entities */}
      <rect x="50" y="450" width="100" height="60" fill="white" stroke="#059669" strokeWidth="2"/>
      <text x="100" y="485" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Customer</text>
      
      <rect x="1250" y="450" width="100" height="60" fill="white" stroke="#059669" strokeWidth="2"/>
      <text x="1300" y="485" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Payment</text>
      <text x="1300" y="500" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Gateway</text>
      
      <rect x="650" y="920" width="100" height="60" fill="white" stroke="#059669" strokeWidth="2"/>
      <text x="700" y="955" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Admin</text>
      
      {/* Data Stores */}
      <rect x="50" y="80" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="50" y1="80" x2="50" y2="120" stroke="#dc2626" strokeWidth="2"/>
      <text x="125" y="105" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Customer</text>
      
      <rect x="900" y="80" width="180" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="900" y1="80" x2="900" y2="120" stroke="#dc2626" strokeWidth="2"/>
      <text x="990" y="105" textAnchor="middle" fontSize="11" fontWeight="bold">DS-ProductCatalog</text>
      
      <rect x="1150" y="330" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="1150" y1="330" x2="1150" y2="370" stroke="#dc2626" strokeWidth="2"/>
      <text x="1225" y="355" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Cart</text>
      
      <rect x="200" y="630" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="200" y1="630" x2="200" y2="670" stroke="#dc2626" strokeWidth="2"/>
      <text x="275" y="655" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Orders</text>
      
      <rect x="1050" y="630" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="1050" y1="630" x2="1050" y2="670" stroke="#dc2626" strokeWidth="2"/>
      <text x="1125" y="655" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Payments</text>
      
      <rect x="600" y="630" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="600" y1="630" x2="600" y2="670" stroke="#dc2626" strokeWidth="2"/>
      <text x="675" y="655" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Inventory</text>
      
      <rect x="900" y="920" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="900" y1="920" x2="900" y2="960" stroke="#dc2626" strokeWidth="2"/>
      <text x="975" y="945" textAnchor="middle" fontSize="11" fontWeight="bold">DS-AdminLogs</text>
      
      {/* Key Flows */}
      <path d="M 150 480 L 390 500" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="250" y="475" fontSize="9" fill="#374151">Order Request</text>
      
      <path d="M 150 180 L 390 210" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="250" y="180" fontSize="9" fill="#374151">Registration</text>
      
      <path d="M 200 120 L 200 140" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 700 260 L 700 350" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="720" y="310" fontSize="9" fill="#374151">Products</text>
      
      <path d="M 760 200 L 900 200" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 900 180 L 760 180" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 1140 200 L 1200 260" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 1200 330 L 1200 350" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 510 500 L 890 500" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="680" y="490" fontSize="9" fill="#374151">Payment Request</text>
      
      <path d="M 890 520 L 510 520" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="680" y="540" fontSize="9" fill="#374151">Payment Result</text>
      
      <path d="M 1010 500 L 1250 480" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 1250 500 L 1010 510" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 450 560 L 350 630" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 450 560 L 600 630" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 700 860 L 700 920" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <path d="M 720 920 L 720 860" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      
      <path d="M 760 800 L 900 920" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
    </svg>
  );

  // Level 2 Diagram
  const Level2Diagram = () => (
    <svg viewBox="0 0 1400 1200" className="w-full h-auto border-2 border-gray-300 bg-white">
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#374151" />
        </marker>
      </defs>
      
      {/* Title */}
      <text x="700" y="30" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#1e40af">
        Level 2: Process 4.0 - Checkout & Order Processing
      </text>
      
      {/* Subprocesses */}
      <circle cx="300" cy="150" r="55" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="300" y="145" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">4.1</text>
      <text x="300" y="160" textAnchor="middle" fill="white" fontSize="10">Validate Cart</text>
      <text x="300" y="173" textAnchor="middle" fill="white" fontSize="10">& Customer</text>
      
      <circle cx="700" cy="150" r="55" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="700" y="145" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">4.2</text>
      <text x="700" y="160" textAnchor="middle" fill="white" fontSize="10">Create</text>
      <text x="700" y="173" textAnchor="middle" fill="white" fontSize="10">Provisional Order</text>
      
      <circle cx="1100" cy="150" r="55" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="1100" y="145" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">4.3</text>
      <text x="1100" y="160" textAnchor="middle" fill="white" fontSize="10">Process</text>
      <text x="1100" y="173" textAnchor="middle" fill="white" fontSize="10">Payment</text>
      
      <circle cx="500" cy="450" r="55" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="500" y="445" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">4.4</text>
      <text x="500" y="460" textAnchor="middle" fill="white" fontSize="10">Confirm Order</text>
      <text x="500" y="473" textAnchor="middle" fill="white" fontSize="10">& Update Inv</text>
      
      <circle cx="900" cy="450" r="55" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="900" y="445" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">4.5</text>
      <text x="900" y="460" textAnchor="middle" fill="white" fontSize="10">Notify</text>
      <text x="900" y="473" textAnchor="middle" fill="white" fontSize="10">Customer</text>
      
      <circle cx="1100" cy="450" r="55" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="1100" y="445" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">4.6</text>
      <text x="1100" y="460" textAnchor="middle" fill="white" fontSize="10">Payment</text>
      <text x="1100" y="473" textAnchor="middle" fill="white" fontSize="10">Failure Handle</text>
      
      <circle cx="700" cy="750" r="55" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
      <text x="700" y="745" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">4.7</text>
      <text x="700" y="760" textAnchor="middle" fill="white" fontSize="10">Post-Order</text>
      <text x="700" y="773" textAnchor="middle" fill="white" fontSize="10">Actions</text>
      
      {/* External Process */}
      <circle cx="1100" cy="300" r="45" fill="#8b5cf6" stroke="#6d28d9" strokeWidth="2"/>
      <text x="1100" y="300" textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">5.0</text>
      <text x="1100" y="313" textAnchor="middle" fill="white" fontSize="9">Payment</text>
      
      {/* Data Stores */}
      <rect x="50" y="130" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="50" y1="130" x2="50" y2="170" stroke="#dc2626" strokeWidth="2"/>
      <text x="125" y="155" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Cart</text>
      
      <rect x="450" y="50" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="450" y1="50" x2="450" y2="90" stroke="#dc2626" strokeWidth="2"/>
      <text x="525" y="75" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Customer</text>
      
      <rect x="850" y="50" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="850" y1="50" x2="850" y2="90" stroke="#dc2626" strokeWidth="2"/>
      <text x="925" y="75" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Inventory</text>
      
      <rect x="450" y="600" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="450" y1="600" x2="450" y2="640" stroke="#dc2626" strokeWidth="2"/>
      <text x="525" y="625" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Orders</text>
      
      <rect x="850" y="600" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="850" y1="600" x2="850" y2="640" stroke="#dc2626" strokeWidth="2"/>
      <text x="925" y="625" textAnchor="middle" fontSize="11" fontWeight="bold">DS-Payments</text>
      
      <rect x="250" y="900" width="150" height="40" fill="white" stroke="#dc2626" strokeWidth="2"/>
      <line x1="250" y1="900" x2="250" y2="940" stroke="#dc2626" strokeWidth="2"/>
      <text x="325" y="925" textAnchor="middle" fontSize="11" fontWeight="bold">DS-AdminLogs</text>
      
      {/* External Entities */}
      <rect x="50" y="420" width="120" height="60" fill="white" stroke="#059669" strokeWidth="2"/>
      <text x="110" y="455" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#059669">Customer</text>
      
      <rect x="1230" y="420" width="120" height="60" fill="white" stroke="#059669" strokeWidth="2"/>
      <text x="1290" y="445" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#059669">Shipping</text>
      <text x="1290" y="460" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#059669">Provider</text>
      
      {/* Flows */}
      <path d="M 200 150 L 245 150" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="210" y="140" fontSize="9" fill="#374151">Cart Data</text>
      
      <path d="M 525 90 L 320 130" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="400" y="100" fontSize="9" fill="#374151">Customer Info</text>
      
      <path d="M 850 80 L 330 130" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="550" y="90" fontSize="9" fill="#374151">Stock Check</text>
      
      <path d="M 355 150 L 645 150" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="470" y="140" fontSize="9" fill="#374151">Validation OK</text>
      
      <path d="M 755 150 L 1045 150" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="870" y="140" fontSize="9" fill="#374151">Prov. Order ID</text>
      
      <path d="M 700 205 L 525 600" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="580" y="380" fontSize="9" fill="#374151">Order (PENDING)</text>
      
      <path d="M 1100 205 L 1100 255" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="1120" y="230" fontSize="9" fill="#374151">Pay Request</text>
      
      <path d="M 1100 345 L 1100 395" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="1120" y="370" fontSize="9" fill="#374151">Pay Result</text>
      
      <path d="M 1055 450 L 555 450" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="780" y="440" fontSize="9" fill="#374151">SUCCESS</text>
      
      <path d="M 1045 465 L 1045 495" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="1055" y="480" fontSize="9" fill="#374151">FAILURE</text>
      
      <path d="M 500 505 L 525 600" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="480" y="560" fontSize="9" fill="#374151">CONFIRMED</text>
      
      <path d="M 530 470 L 850 90" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="650" y="260" fontSize="9" fill="#374151">Update Stock</text>
      
      <path d="M 555 450 L 845 450" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="680" y="440" fontSize="9" fill="#374151">Order Info</text>
      
      <path d="M 170 450 L 445 450" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="280" y="440" fontSize="9" fill="#374151">Confirmation</text>
      
      <path d="M 900 505 L 700 695" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="780" y="600" fontSize="9" fill="#374151">Trigger</text>
      
      <path d="M 1100 505 L 525 600" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="800" y="560" fontSize="9" fill="#374151">FAILED</text>
      
      <path d="M 1070 480 L 900 90" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="950" y="270" fontSize="9" fill="#374151">Release Stock</text>
      
      <path d="M 1120 260 L 925 600" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="1000" y="420" fontSize="9" fill="#374151">Pay Record</text>
      
      <path d="M 700 805 L 400 900" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="520" y="860" fontSize="9" fill="#374151">Audit Log</text>
      
      <path d="M 755 750 L 1230 450" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="980" y="580" fontSize="9" fill="#374151">Ship Request</text>
      
      <path d="M 1045 180 L 1045 250" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)"/>
      <text x="990" y="220" fontSize="9" fill="#374151">Retry</text>
      
      {/* Legend */}
      <g transform="translate(50, 1050)">
        <text x="0" y="0" fontSize="14" fontWeight="bold" fill="#1e40af">Legend:</text>
        <circle cx="80" cy="25" r="20" fill="#3b82f6" stroke="#1e40af" strokeWidth="1"/>
        <text x="110" y="30" fontSize="11">Process (subprocess of 4.0)</text>
        
        <circle cx="320" cy="25" r="20" fill="#8b5cf6" stroke="#6d28d9" strokeWidth="1"/>
        <text x="350" y="30" fontSize="11">External Process (5.0)</text>
        
        <rect x="60" y="50" width="60" height="25" fill="white" stroke="#dc2626" strokeWidth="1"/>
        <line x1="60" y1="50" x2="60" y2="75" stroke="#dc2626" strokeWidth="1"/>
        <text x="130" y="67" fontSize="11">Data Store</text>
        
        <rect x="260" y="53" width="60" height="20" fill="white" stroke="#059669" strokeWidth="1"/>
        <text x="330" y="67" fontSize="11">External Entity</text>
      </g>
    </svg>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Online Shopping Portal - Data Flow Diagrams
          </h1>
          <p className="text-gray-600 mb-4">
            Complete DFD hierarchy following formal software engineering notation
          </p>
          
          {/* Level Selector */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveLevel('context')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeLevel === 'context'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Context Diagram (Level 0)
            </button>
            <button
              onClick={() => setActiveLevel('level1')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeLevel === 'level1'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Level 1 DFD
            </button>
            <button
              onClick={() => setActiveLevel('level2')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeLevel === 'level2'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Level 2 DFD
            </button>
          </div>
        </div>

        {/* Diagram Display */}
        <div className="bg-white rounded-lg shadow-xl p-6">
          {activeLevel === 'context' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Context Diagram (Level 0)
              </h2>
              <p className="text-gray-600 mb-4">
                Single process overview showing the Online Shopping Portal system boundary, 
                external entities, and major data flows.
              </p>
              <ContextDiagram />
            </div>
          )}
          
          {activeLevel === 'level1' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Level 1 DFD
              </h2>
              <p className="text-gray-600 mb-4">
                Decomposition of the main system into six major processes: Customer Management, 
                Product Catalog & Search, Shopping Cart Management, Checkout & Order Processing, 
                Payment Handling, and Admin Management.
              </p>
              <Level1Diagram />
            </div>
          )}
          
          {activeLevel === 'level2' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Level 2 DFD - Checkout & Order Processing (Process 4.0)
              </h2>
              <p className="text-gray-600 mb-4">
                Detailed breakdown of the checkout process showing validation, provisional order 
                creation, payment processing, order confirmation, customer notification, failure 
                handling, and post-order actions.
              </p>
              <Level2Diagram />
            </div>
          )}
          
          {/* Legend and Notes */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-bold text-gray-800 mb-2">DFD Notation Guide:</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li><strong>Circles (Blue):</strong> Processes - represent transformation or manipulation of data</li>
              <li><strong>Rectangles (Green):</strong> External Entities - sources or destinations of data outside system boundary</li>
              <li><strong>Open Rectangles (Red):</strong> Data Stores - repositories for data at rest</li>
              <li><strong>Arrows:</strong> Data Flows - show movement of data between components</li>
              <li><strong>Process Numbering:</strong> Hierarchical (0.0 → 1.0, 2.0... → 4.1, 4.2...)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DFDDiagram;