import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'motion/react'
import './FeaturedProjects.css'

export default function FeaturedProjects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [modalProject, setModalProject] = useState(null)
  const [modalTab, setModalTab] = useState('overview') // 'overview' | 'hld' | 'lld' | 'video'
  const [activeHldStep, setActiveHldStep] = useState(0)
  const [hldAutoPlay, setHldAutoPlay] = useState(true)
  const [selectedEntityIdx, setSelectedEntityIdx] = useState(0)
  const [selectedEndpointIdx, setSelectedEndpointIdx] = useState(0)

  const projectsData = [
    {
      id: 'rentease',
      num: '01',
      title: 'RentEase',
      featured: true,
      categoryBadge: 'Full-Stack Platform',
      subtitle: '4-Role Property, Rent & Home-Services Ecosystem',
      shortDesc:
        'A 28-table full-stack property management & home-services marketplace uniting Tenants, Landlords, Service Providers, and Admins with Razorpay multi-month billing, Socket.IO chat, PDFKit receipts, and OSM discovery.',
      tags: ['All', 'Full-Stack', 'Backend'],
      showcaseImage: '/Projects/Rentease/Images-rentease/cover-main-image.png',
      videoSrc: '/projects-videos/Rentease-video.mp4',
      liveUrl: 'https://github.com/Sairam-Muttukuru',
      githubUrl: 'https://github.com/Sairam-Muttukuru',
      duration: '3 Months',
      role: 'Full-Stack Architect',
      techStack: [
        { name: 'React 19', iconImg: '/Technical-skills-clean/reactjs.png', type: 'img' },
        { name: 'Node.js', iconImg: '/Technical-skills-clean/nodejs.png', type: 'img' },
        { name: 'PostgreSQL', iconImg: '/Technical-skills-clean/postgressql.png', type: 'img' },
        { name: 'Express 5', iconImg: '/Technical-skills-clean/express.png', type: 'img' },
        { name: 'Socket.IO', iconType: 'websocket', type: 'svg' },
        { name: 'Razorpay', iconType: 'jwt', type: 'svg' }
      ],
      problemSolution: {
        problem:
          'Rental operations fragment across spreadsheets, manual UPI screenshots, unverified home-service contacts, and delayed maintenance—leaving tenants without transparent ledgers and landlords chasing rent cycles manually.',
        solution:
          'RentEase unifies 4 role portals around 28 PostgreSQL tables: automated IST rent & late-fee calculation, PG/Bachelor rent splitting, Razorpay checkout with multi-month cycle splitting, PDFKit official receipts, Socket.IO chat, and a 4-tier home-services marketplace.'
      },
      architecture: {
        frontend: 'React 19 + Vite + Tailwind CSS + Framer Motion + i18n (en/hi/te) + Leaflet/Overpass',
        backend: 'Node.js + Express 5 (15 REST Modules) + Socket.IO + Dual node-cron + PDFKit',
        database: 'PostgreSQL 17.6 (28 Tables) + Razorpay + Cloudinary CDN + 27 Nodemailer Modules'
      },
      hld: {
        summary:
          'Production monolith uniting React 19 SPA (Vercel) and Express 5 + Socket.IO (Render) over a 28-table PostgreSQL 17.6 database, integrated with Razorpay, Cloudinary, OSM Nominatim/Overpass, PDFKit, and dual daily cron schedulers.',
        roles: [
          { role: 'TENANT', scope: 'Multi-property switcher, Razorpay rent/deposit, PDFKit/jsPDF receipts, complaints, home services, Socket.IO chat' },
          { role: 'LANDLORD', scope: '5-type Property CRUD, auto-geocoding, PG/Bachelor rent split, visit approvals, announcements, finance analytics' },
          { role: 'SERVICE_PROVIDER', scope: '4-tier catalog CRUD, accept/complete jobs, worker_details & service_slots dispatch, payouts & Socket alerts' },
          { role: 'ADMIN', scope: 'Platform KPIs & Recharts, user block (per-request DB check), scam flag (is_fake), complaint-to-service conversion, audit logs' }
        ],
        flow: [
          {
            layer: 'React 19 SPA',
            detail: 'Auth/Theme/i18n + Maps',
            packet: 'HTTPS Bearer JWT + Socket.IO',
            story: 'User interacts via role-scoped portals with i18n (en/hi/te), Leaflet + 2.5km Overpass POI queries, or Razorpay Checkout SDK; Axios interceptor auto-handles 401/403.',
            why: 'Client-side jsPDF + Canvas 400×400 image fallback guarantee smooth UX even if external services hiccup.'
          },
          {
            layer: 'Express 5 & Auth',
            detail: '15 Route Modules + RBAC',
            packet: 'Verified User (Active) + Role',
            story: 'AuthMiddleware verifies the 24h JWT and runs a live DB check rejecting Blocked accounts on every request before RoleMiddleware routes to controllers.',
            why: 'Immediate per-request block enforcement prevents revoked or blocked users from reusing unexpired JWTs.'
          },
          {
            layer: 'Core Services',
            detail: 'Rent, Split, Cascade & Slots',
            packet: 'ACID SQL + HMAC-SHA256',
            story: 'TenantService computes IST rent & late fees; PaymentService verifies Razorpay signatures and splits multi-month payments into RENT-<ts>-M# rows.',
            why: 'Server-authoritative math and 8-stage SQL transactions keep multi-table financial & occupancy state consistent.'
          },
          {
            layer: '28-Table PG & Async',
            detail: 'PG 17.6 + Cron + Socket + PDF',
            packet: 'PDFKit Stream + 27 Emails',
            story: 'Data commits to PostgreSQL while SocketService emits to user_<id> rooms, PDFKit streams A4 receipts, and 8:30 PM / 9:00 AM cron jobs dispatch rent alerts.',
            why: 'Fire-and-forget email/socket fan-out keeps API latency snappy while delivering instant real-time updates.'
          }
        ],
        components: [
          { name: '4-Role RBAC & Pre-Signup Linking', badge: 'Auth + Audit', desc: 'Auto-links pre-invited tenant_members.tenant_emailid on signup/login, runs per-request Blocked check, and logs to admin_audit_logs.' },
          { name: 'IST Rent, Split & Late-Fee Engine', badge: 'Billing Math', desc: 'Normalizes UTC→IST (+5.5h), charges per-bed for PG/Hostel vs equal split for Bachelors, and computes overdue daily late penalties.' },
          { name: 'Razorpay + Dual PDF Pipeline', badge: 'PDFKit + jsPDF', desc: 'Verifies HMAC-SHA256 signatures, splits multi-month rent cycles, and generates official PDFKit A4 receipts (RENT / SEC-DEP / SVC).' },
          { name: '4-Tier Home Services & Slots', badge: 'Marketplace', desc: 'Manages categories → types → sub-types → services, worker_details JSONB dispatch, service_slots, reviews, and provider_earnings.' }
        ],
        scalability: [
          'Dual node-cron schedulers (8:30 PM RentReminderCron & 9:00 AM RentScheduler) automate overdue & upcoming rent notices across 27 email modules',
          'Multi-tab Socket.IO presence (Map<userId, Set<socketId>>) emits offline only when a user closes their last active browser tab',
          'Nominatim auto-geocoding on property save + 2.5km Overpass API POI caching + Cloudinary CDN with Canvas JPEG fallback'
        ]
      },
      lld: {
        relations: 'users ──▶ properties ──▶ tenants ──▶ tenant_members / rent_payments  |  complaints ──▶ service_requests ──▶ service_slots & provider_earnings',
        entities: [
          {
            table: 'users',
            role: '4-Role Identity (28 Tables Total)',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'first_name / last_name', type: 'TEXT', key: '' },
              { name: 'email', type: 'VARCHAR(100)', key: 'UQ' },
              { name: 'role', type: 'TENANT|LANDLORD|ADMIN|SERVICE_PROVIDER', key: 'CHK' },
              { name: 'status', type: 'VARCHAR(20) (Active|Blocked)', key: '' }
            ]
          },
          {
            table: 'properties',
            role: '5-Type Inventory + Geo + Financials',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'landlord_id', type: 'INTEGER', key: 'FK → users' },
              { name: 'property_type', type: 'Apt|House|PG|Shop|Office', key: '' },
              { name: 'latitude / longitude', type: 'NUMERIC (Nominatim)', key: 'GEO' },
              { name: 'sharing_capacity', type: 'INTEGER', key: '' },
              { name: 'late_penalty_amount / rent_due_day', type: 'NUMERIC / INT', key: '' },
              { name: 'is_fake', type: 'BOOLEAN', key: '' }
            ]
          },
          {
            table: 'tenants',
            role: 'Residency & Billing State',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'property_id', type: 'INTEGER', key: 'FK → properties' },
              { name: 'user_id / landlord_id', type: 'INTEGER', key: 'FK → users' },
              { name: 'tenant_type', type: 'FAMILY | BACHELORS', key: 'CHK' },
              { name: 'monthly_rent', type: 'NUMERIC(10,2)', key: '' },
              { name: 'payment_status', type: 'PAID | PENDING | OVERDUE', key: 'CHK' },
              { name: 'last_paid_month', type: 'DATE', key: '' }
            ]
          },
          {
            table: 'tenant_members',
            role: 'Occupants & Pre-Signup Email Link',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'tenant_id', type: 'INTEGER', key: 'FK → tenants' },
              { name: 'full_name / phone / relation', type: 'VARCHAR', key: '' },
              { name: 'is_primary', type: 'BOOLEAN', key: 'UQ(1/tenant)' },
              { name: 'tenant_emailid', type: 'VARCHAR(255)', key: 'LINK' },
              { name: 'rent_amount / rent_due_day', type: 'NUMERIC / INT', key: '' }
            ]
          },
          {
            table: 'rent_payments',
            role: 'Multi-Month & Deposit Ledger',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'tenant_id / property_id', type: 'INTEGER', key: 'FK' },
              { name: 'amount', type: 'NUMERIC(10,2)', key: '' },
              { name: 'due_date / payment_date', type: 'DATE', key: '' },
              { name: 'transaction_id', type: 'VARCHAR(255)', key: 'IDEM' },
              { name: 'receipt_number', type: 'RENT-* | SEC-DEP-*', key: '' }
            ]
          },
          {
            table: 'service_requests',
            role: '4-Tier Marketplace & Dispatch',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'complaint_id', type: 'INTEGER', key: 'FK → complaints' },
              { name: 'provider_service_id', type: 'INTEGER', key: 'FK → provider_services' },
              { name: 'worker_details', type: 'JSONB', key: '' },
              { name: 'service_payment_status', type: 'VARCHAR(20)', key: '' },
              { name: 'service_receipt_number', type: 'SVC-* (VARCHAR 50)', key: '' }
            ]
          },
          {
            table: 'service_slots',
            role: 'Technician Visit Scheduling',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'service_request_id', type: 'INTEGER', key: 'FK → service_requests' },
              { name: 'provider_id', type: 'INTEGER', key: 'FK → service_providers' },
              { name: 'visit_date', type: 'DATE', key: '' },
              { name: 'start_time / end_time', type: 'TIME (end > start)', key: 'CHK' },
              { name: 'status', type: 'CONFIRMED|CANCELLED|COMPLETED', key: 'CHK' }
            ]
          },
          {
            table: 'messages',
            role: 'Indexed 1:1 Socket.IO Chat',
            columns: [
              { name: 'id', type: 'INTEGER', key: 'PK' },
              { name: 'sender_id / receiver_id', type: 'INTEGER', key: 'IDX(conv)' },
              { name: 'property_id', type: 'INTEGER', key: 'FK → properties' },
              { name: 'content', type: 'TEXT', key: '' },
              { name: 'is_read', type: 'BOOLEAN', key: '' }
            ]
          }
        ],
        endpoints: [
          {
            method: 'POST',
            path: '/api/payment/rent-payment',
            desc: 'Idempotent by transaction_id, splits multi-month rent into RENT-<ts>-M# rows, emails + notifies landlord',
            request: '{\n  "tenantId": 42,\n  "amount": 32000,\n  "razorpay_payment_id": "pay_Q8xK2"\n}',
            response: '{\n  "receipts": ["RENT-176524-M1", "RENT-176524-M2"],\n  "payment_status": "PAID",\n  "last_paid_month": "2026-12-05"\n}'
          },
          {
            method: 'POST',
            path: '/api/tenants/property/:propertyId',
            desc: 'Validates capacity & PG/Bachelor user existence, splits rent equally for BACHELORS, sends invite mail',
            request: '{\n  "email": "arjun@mail.com",\n  "tenant_type": "BACHELORS",\n  "start_date": "2026-12-01"\n}',
            response: '{\n  "tenantId": 42,\n  "monthly_rent": 8500,\n  "splitAppliedToExisting": true\n}'
          },
          {
            method: 'GET',
            path: '/api/tenants/dashboard',
            desc: 'Aggregates multi-property residencies, IST accumulated due, daily late fees & unpaid cycle ranges',
            request: 'GET /api/tenants/dashboard\nAuthorization: Bearer <jwt_24h>',
            response: '{\n  "accumulated_due": 17250,\n  "late_fee": 250,\n  "next_due_date_display": "5 Dec - 5 Jan"\n}'
          },
          {
            method: 'POST',
            path: '/api/service-provider/slots',
            desc: 'Assigns technician worker_details JSONB + creates service_slots (end > start) & sends slot email',
            request: '{\n  "serviceRequestId": 108,\n  "visit_date": "2026-12-10",\n  "start_time": "10:00", "end_time": "12:00",\n  "worker_details": [{"name": "Ravi", "phone": "98..."}]\n}',
            response: '{\n  "slotStatus": "CONFIRMED",\n  "mailSent": "sendSlotMail"\n}'
          },
          {
            method: 'POST',
            path: '/api/messages/send',
            desc: 'Persists 1:1 message to PostgreSQL and emits new_message + unread_update to user_<receiverId>',
            request: '{\n  "receiver_id": 15,\n  "property_id": 7,\n  "content": "Rent receipt downloaded!"\n}',
            response: 'WS -> user_15: new_message + unread_update { contact_id: 42, unread_count: 1 }'
          },
          {
            method: 'DELETE',
            path: '/api/properties/:id',
            desc: 'Rejects if tenant_count > 0; else runs 8-stage cascading SQL transaction (BEGIN..COMMIT)',
            request: 'DELETE /api/properties/7\nRole: LANDLORD (owner check)',
            response: '{\n  "deletedStages": 8,\n  "transaction": "COMMITTED"\n}'
          }
        ],
        patterns: [
          { title: 'Multi-Month Cycle Splitting', detail: 'Computes monthsCovered = max(1, round(amount / monthlyRent)) and allocates across unpaid 31-day cycles with remainder in the final row.' },
          { title: 'IST Rent & Late-Fee Engine', detail: 'Shifts UTC dates by +5.5h to IST, normalizes due anchor to move-in month, and accrues daily latePenaltyAmount on unpaid cycles.' },
          { title: '8-Stage Cascading SQL Delete', detail: 'BEGIN..COMMIT transaction cleanly purges service_updates/slots/requests, complaints, payments, tenants, bookings, images, and property.' },
          { title: 'PG vs Bachelors Rent Split', detail: 'Charges full per-bed price for PG/Hostel; divides price equally across all tenants via updateAllRentsForProperty for Bachelors.' },
          { title: 'Multi-Tab Socket Presence', detail: 'Map<userId, { socketIds: Set, online }> tracks multiple open tabs and emits offline only when the last socket disconnects.' },
          { title: 'Cloudinary + Canvas Fallback', detail: 'Uploads FormData to Cloudinary CDN and falls back seamlessly to HTML5 Canvas 400×400 JPEG (0.82) Data URL on failure.' }
        ]
      },
      learnings: [
        'Architected a 28-table PostgreSQL schema supporting 4 RBAC portals, 5 property categories, and a 4-tier home-services marketplace.',
        'Built an IST-normalized rent & late-fee engine with Razorpay HMAC-SHA256 verification, multi-month cycle splitting, and PDFKit receipts.',
        'Engineered Socket.IO user_<id> room routing with Set<socketId> presence alongside dual node-cron rent reminder schedulers.'
      ]
    },
    {
      id: 'foodaura',
      num: '02',
      title: 'FoodAura',
      featured: false,
      categoryBadge: 'Full-Stack Delivery App',
      subtitle: 'Food Ordering & Live Tracking Platform',
      shortDesc:
        'Full-stack food delivery platform featuring dietary discovery, an optimistic cart engine, instant coupons, and live kitchen-to-doorstep tracking.',
      tags: ['All', 'Full-Stack', 'Frontend'],
      showcaseImage: '/showcase_foodaura_ultra.jpg',
      videoSrc: '/projects-videos/FoodAura - video.mp4',
      liveUrl: 'https://github.com/Sairam-Muttukuru',
      githubUrl: 'https://github.com/Sairam-Muttukuru',
      duration: '2.5 Months',
      role: 'Full-Stack Developer',
      techStack: [
        { name: 'React.js', iconImg: '/Technical-skills-clean/reactjs.png', type: 'img' },
        { name: 'Node.js', iconImg: '/Technical-skills-clean/nodejs.png', type: 'img' },
        { name: 'PostgreSQL', iconImg: '/Technical-skills-clean/postgressql.png', type: 'img' },
        { name: 'Express.js', iconImg: '/Technical-skills-clean/express.png', type: 'img' }
      ],
      problemSolution: {
        problem:
          'Local kitchens lose steep commissions to aggregators while users deal with laggy multi-step checkouts and opaque delivery updates.',
        solution:
          'FoodAura creates a direct restaurant-to-customer pipeline with sub-second optimistic cart updates and live WebSocket order milestones.'
      },
      architecture: {
        frontend: 'React + Redux Toolkit + Tailwind CSS (Optimistic Cart State)',
        backend: 'Node.js Express API with event-driven order state machine',
        database: 'PostgreSQL geospatial queries + Cloudinary CDN dish media'
      },
      hld: {
        summary:
          'Event-driven food commerce architecture pairing a zero-latency optimistic React cart with server-authoritative pricing, geospatial discovery, and WebSocket order telemetry.',
        flow: [
          {
            layer: 'Diner / Kitchen UI',
            detail: 'React + Redux Cart',
            packet: 'Optimistic Mutation',
            story: 'Diner adds dishes & applies coupons with 0ms UI lag via Redux optimistic state before checkout verification.',
            why: 'Eliminates sluggish spinner delays during menu customization.'
          },
          {
            layer: 'API & Rate Limiter',
            detail: 'Express + JWT Auth',
            packet: 'Validated Cart Payload',
            story: 'API gateway enforces rate limits, validates JWT session, and forwards checkout payload to the pricing engine.',
            why: 'Protects checkout endpoints from burst abuse and tampered totals.'
          },
          {
            layer: 'Order Orchestrator',
            detail: 'Pricing + 4-Stage FSM',
            packet: 'Order State Transition',
            story: 'Recalculates item prices & coupons strictly from DB records, then persists order inside a 4-stage FSM.',
            why: 'Prevents client price spoofing and invalid order stage jumps.'
          },
          {
            layer: 'Storage & Telemetry',
            detail: 'PostgreSQL GIS + WS',
            packet: 'Live Kitchen Broadcast',
            story: 'PostgreSQL GIS calculates delivery ETA while room-scoped WebSockets stream live kitchen updates to the diner.',
            why: 'Zero client polling needed for real-time order tracking.'
          }
        ],
        components: [
          { name: 'Discovery & Catalog Engine', badge: 'Geospatial', desc: 'Geospatial radius lookup combined with dietary, rating, and cuisine filters.' },
          { name: 'Authoritative Pricing Service', badge: 'Tamper-Proof', desc: 'Recalculates item subtotals, taxes, and coupon rules server-side on checkout.' },
          { name: 'Order State Machine', badge: 'FSM Guard', desc: 'Drives sequential kitchen milestones (PLACED → COOKING → EN_ROUTE → DELIVERED).' },
          { name: 'Live Telemetry Stream', badge: 'WebSocket', desc: 'Room-scoped WebSocket channels broadcast live order updates without polling.' }
        ],
        scalability: [
          'Cloudinary CDN serves adaptive WebP dish imagery with zero API server bandwidth overhead',
          'Event-driven WebSocket rooms replace repetitive client polling during active deliveries',
          'Indexed geospatial queries keep nearby restaurant discovery fast as catalog grows'
        ]
      },
      lld: {
        relations: 'restaurants ──(1:N)──▶ menu_items  |  users ──(1:N)──▶ orders ──(1:N)──▶ order_items',
        entities: [
          {
            table: 'restaurants',
            role: 'Geo Directory',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'owner_id', type: 'UUID', key: 'FK → users' },
              { name: 'name', type: 'VARCHAR', key: '' },
              { name: 'lat / lng', type: 'DOUBLE', key: 'GIS' },
              { name: 'is_open', type: 'BOOLEAN', key: '' }
            ]
          },
          {
            table: 'menu_items',
            role: 'Dish Catalog',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'restaurant_id', type: 'UUID', key: 'FK → restaurants' },
              { name: 'name', type: 'VARCHAR', key: '' },
              { name: 'price', type: 'NUMERIC', key: '' },
              { name: 'is_veg', type: 'BOOLEAN', key: 'IDX' }
            ]
          },
          {
            table: 'orders',
            role: 'Order Lifecycle',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'user_id', type: 'UUID', key: 'FK → users' },
              { name: 'restaurant_id', type: 'UUID', key: 'FK → restaurants' },
              { name: 'total', type: 'NUMERIC', key: '' },
              { name: 'status', type: 'ENUM(PLACED..DELIVERED)', key: '' }
            ]
          },
          {
            table: 'order_items',
            role: 'Line Snapshot',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'order_id', type: 'UUID', key: 'FK → orders' },
              { name: 'menu_item_id', type: 'UUID', key: 'FK → menu_items' },
              { name: 'qty', type: 'INT', key: '' },
              { name: 'unit_price', type: 'NUMERIC', key: '' }
            ]
          }
        ],
        endpoints: [
          {
            method: 'GET',
            path: '/api/restaurants/nearby?lat=&lng=',
            desc: 'Radius-sorted restaurant lookup with dietary filters',
            request: 'GET /api/restaurants/nearby?lat=14.44&lng=79.98&veg=true',
            response: '{\n  "count": 12,\n  "nearestEtaMin": 18,\n  "cached": false\n}'
          },
          {
            method: 'POST',
            path: '/api/cart/validate',
            desc: 'Server-side coupon verification & price integrity check',
            request: '{\n  "items": [{"id": "dish_12", "qty": 2}],\n  "coupon": "AURA20"\n}',
            response: '{\n  "subtotal": 28.00,\n  "discount": 5.60,\n  "finalTotal": 22.40\n}'
          },
          {
            method: 'POST',
            path: '/api/orders/checkout',
            desc: 'Transactional order + order_items insert & initial WS event',
            request: '{\n  "restaurantId": "rest_07",\n  "addressId": "addr_3",\n  "coupon": "AURA20"\n}',
            response: '{\n  "orderId": "ord_5512",\n  "status": "PLACED",\n  "wsRoom": "order:ord_5512"\n}'
          },
          {
            method: 'PATCH',
            path: '/api/orders/:id/status',
            desc: 'Kitchen status advance validated by FSM + live client push',
            request: '{\n  "nextStatus": "COOKING"\n}',
            response: '{\n  "orderId": "ord_5512",\n  "status": "COOKING",\n  "etaMinutes": 16\n}'
          }
        ],
        patterns: [
          { title: 'Optimistic UI + Rollback', detail: 'Mutates Redux cart immediately at 60fps and rolls back cleanly if server coupon validation rejects.' },
          { title: 'Finite State Machine', detail: 'Enforces strict sequential transitions (PLACED → COOKING → EN_ROUTE → DELIVERED).' },
          { title: 'Haversine ETA Engine', detail: 'Computes real-time courier distance and kitchen prep time into live ETA updates.' }
        ]
      },
      learnings: [
        'Engineered an optimistic UI cart engine for zero-latency dish customization.',
        'Replaced polling with WebSocket broadcasts for live kitchen preparation status.',
        'Built geospatial distance queries to compute accurate delivery ETAs.'
      ]
    },
    {
      id: 'connectx',
      num: '03',
      title: 'ConnectX',
      featured: false,
      categoryBadge: 'Real-Time Platform',
      subtitle: 'Chat & HD WebRTC Calling System',
      shortDesc:
        'Real-time communication suite powered by Spring Boot STOMP WebSockets and WebRTC for instant chat, live presence, and 1-on-1 HD video calls.',
      tags: ['All', 'Full-Stack', 'Backend'],
      showcaseImage: '/Projects/ConnectX/connectX-cover-image.png',
      videoSrc: '/projects-videos/ConnectX - video.mp4',
      liveUrl: 'https://github.com/Sairam-Muttukuru',
      githubUrl: 'https://github.com/Sairam-Muttukuru',
      duration: '3 Months',
      role: 'Backend & Real-Time Lead',
      techStack: [
        { name: 'React.js', iconImg: '/Technical-skills-clean/reactjs.png', type: 'img' },
        { name: 'Spring Boot', iconImg: '/Technical-skills-clean/springboot.png', type: 'img' },
        { name: 'WebSocket', iconType: 'websocket', type: 'svg' },
        { name: 'WebRTC', iconType: 'webrtc', type: 'svg' }
      ],
      problemSolution: {
        problem:
          'Chat platforms often break on flaky network handoffs, dropped WebSockets, and fragile NAT traversal during P2P video sessions.',
        solution:
          'ConnectX pairs exponential-backoff socket reconnection with STUN/TURN ICE negotiation and batched message persistence.'
      },
      architecture: {
        frontend: 'React + WebRTC MediaStream API + Tailwind CSS',
        backend: 'Java Spring Boot STOMP/WebSocket Broker + Spring Security',
        database: 'PostgreSQL chat persistence + STUN/TURN coturn NAT traversal'
      },
      hld: {
        summary:
          'Hybrid real-time architecture separating low-latency STOMP WebSocket signaling & messaging from peer-to-peer WebRTC media streams via STUN/TURN NAT traversal.',
        flow: [
          {
            layer: 'Peer Clients',
            detail: 'React + WebRTC + STOMP',
            packet: 'WS CONNECT + SDP Offer',
            story: 'Client opens a persistent STOMP WebSocket connection and captures local camera/mic via WebRTC MediaStream API.',
            why: 'Keeps UI responsive with instant typing indicators and zero-stutter track toggles.'
          },
          {
            layer: 'Security Handshake',
            detail: 'Spring Security + JWT',
            packet: 'Authenticated Session',
            story: 'Spring ChannelInterceptor validates the JWT bearer token during the initial WebSocket CONNECT frame.',
            why: 'Prevents unauthenticated socket hijacking before any message subscription.'
          },
          {
            layer: 'Message & Signaling',
            detail: 'Spring STOMP Broker',
            packet: 'SDP / ICE + /queue/messages',
            story: 'STOMP broker routes private messages, presence heartbeats, and exchanges WebRTC SDP/ICE signaling packets.',
            why: 'Decouples lightweight control signaling from heavy video data.'
          },
          {
            layer: 'Persistence & Media',
            detail: 'PostgreSQL + STUN/TURN',
            packet: 'Direct P2P UDP Stream',
            story: 'Chat messages batch-persist to PostgreSQL while STUN/TURN Coturn negotiates direct P2P HD video between browsers.',
            why: 'Offloads heavy audio/video bandwidth completely from the Spring Boot server.'
          }
        ],
        components: [
          { name: 'JWT Socket Interceptor', badge: 'Handshake Auth', desc: 'Authenticates both REST endpoints and WebSocket CONNECT handshake headers.' },
          { name: 'STOMP Messaging Broker', badge: 'Pub / Sub', desc: 'Routes private /user/queue/messages, typing indicators, and read receipts in real time.' },
          { name: 'WebRTC Signaling Relay', badge: 'SDP / ICE', desc: 'Exchanges SDP offer/answer and ICE candidates cleanly before direct P2P media locks in.' },
          { name: 'STUN / TURN NAT Layer', badge: 'Coturn Relay', desc: 'Establishes direct peer UDP streams and falls back to Coturn relay behind strict firewalls.' }
        ],
        scalability: [
          'Peer-to-peer WebRTC keeps heavy audio/video bandwidth off the Spring Boot application server',
          'Message write-batching and unread-count caching reduce PostgreSQL write amplification',
          'Heartbeat TTL + exponential-backoff reconnect prevent thundering-herd socket storms'
        ]
      },
      lld: {
        relations: 'users ──(M:N via participants)──▶ conversations ──(1:N)──▶ messages  |  users ──▶ call_logs',
        entities: [
          {
            table: 'users',
            role: 'Presence & Profile',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'username', type: 'VARCHAR', key: 'UQ' },
              { name: 'status', type: 'ENUM(ONLINE|AWAY|OFFLINE)', key: '' },
              { name: 'last_seen_at', type: 'TIMESTAMP', key: '' }
            ]
          },
          {
            table: 'conversations',
            role: 'Chat Rooms',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'type', type: 'ENUM(DIRECT|GROUP)', key: '' },
              { name: 'created_at', type: 'TIMESTAMP', key: '' }
            ]
          },
          {
            table: 'messages',
            role: 'Thread Ledger',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'conversation_id', type: 'UUID', key: 'FK → conversations' },
              { name: 'sender_id', type: 'UUID', key: 'FK → users' },
              { name: 'content', type: 'TEXT', key: '' },
              { name: 'sent_at', type: 'TIMESTAMP', key: 'IDX' }
            ]
          },
          {
            table: 'call_logs',
            role: 'WebRTC Telemetry',
            columns: [
              { name: 'id', type: 'UUID', key: 'PK' },
              { name: 'caller_id', type: 'UUID', key: 'FK → users' },
              { name: 'callee_id', type: 'UUID', key: 'FK → users' },
              { name: 'call_type', type: 'ENUM(AUDIO|VIDEO)', key: '' },
              { name: 'duration_sec', type: 'INT', key: '' }
            ]
          }
        ],
        endpoints: [
          {
            method: 'STOMP',
            path: '/app/chat.send',
            desc: 'Persists chat payload & pushes to /user/{id}/queue/messages',
            request: 'SEND /app/chat.send\n{ "convId": "c_44", "text": "Ready for review?" }',
            response: 'MESSAGE /user/u_9/queue/messages\n{ "msgId": "m_901", "delivered": true }'
          },
          {
            method: 'STOMP',
            path: '/app/signal.offer | .ice',
            desc: 'Relays WebRTC SDP session offers and ICE candidates',
            request: 'SEND /app/signal.offer\n{ "to": "u_9", "sdpType": "offer" }',
            response: 'MESSAGE /user/u_9/queue/signal\n{ "from": "u_1", "iceState": "CONNECTED" }'
          },
          {
            method: 'STOMP',
            path: '/app/presence.ping',
            desc: 'Refreshes online TTL heartbeat & broadcasts status delta',
            request: 'SEND /app/presence.ping\n{ "userId": "u_1", "state": "ONLINE" }',
            response: 'BROADCAST /topic/presence\n{ "userId": "u_1", "ttlSec": 30 }'
          },
          {
            method: 'GET',
            path: '/api/messages/:convId?cursor=',
            desc: 'Cursor-paginated chat history fetch (O(1) keyset lookup)',
            request: 'GET /api/messages/c_44?cursor=2026-12-08T10:20:00Z&limit=30',
            response: '{\n  "messages": 30,\n  "hasMore": true,\n  "lookupMs": 6\n}'
          }
        ],
        patterns: [
          { title: 'Cursor Keyset Pagination', detail: 'Indexes (conversation_id, sent_at DESC) for constant-time chat scroll without OFFSET lag.' },
          { title: 'Exponential Backoff + Jitter', detail: 'Staggers STOMP reconnects (min(30s, 1s * 2^attempt) + jitter) to avoid thundering herds.' },
          { title: 'Pub-Sub Frame Decoupling', detail: 'Separates STOMP frame ingestion from unread counter caching and delivery.' }
        ]
      },
      learnings: [
        'Mastered WebRTC SDP signaling exchange and ICE candidate negotiation.',
        'Implemented message batching & unread count caching in Spring Boot.',
        'Built seamless in-call audio/video track toggling with zero stream drop.'
      ]
    }
  ]

  const safeIndex = activeIndex < projectsData.length ? activeIndex : 0
  const centerProject = projectsData[safeIndex] || projectsData[0]

  const selectSlide = (idx) => {
    setActiveIndex(idx)
    setIsVideoPlaying(false)
  }

  const stepSlide = (delta) => {
    if (projectsData.length <= 1) return
    setActiveIndex((prev) => (prev + delta + projectsData.length) % projectsData.length)
    setIsVideoPlaying(false)
  }

  const getRelativeSlot = (idx) => {
    const total = projectsData.length
    if (total === 1) return 'center'
    if (total === 2) return idx === safeIndex ? 'center' : 'right'
    const diff = (idx - safeIndex + total) % total
    if (diff === 0) return 'center'
    if (diff === 1) return 'right'
    return 'left'
  }

  const openModal = (project, tab = 'overview') => {
    setModalProject(project)
    setModalTab(tab)
    setActiveHldStep(0)
    setHldAutoPlay(true)
    setSelectedEntityIdx(0)
    setSelectedEndpointIdx(0)
  }

  // Auto-advance the HLD Live Request Journey Simulator when HLD tab is open
  useEffect(() => {
    if (!modalProject || modalTab !== 'hld' || !hldAutoPlay) return
    const id = setInterval(() => {
      setActiveHldStep((prev) => (prev + 1) % modalProject.hld.flow.length)
    }, 2800)
    return () => clearInterval(id)
  }, [modalProject, modalTab, hldAutoPlay])

  useEffect(() => {
    if (!modalProject) return
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyPadding = document.body.style.paddingRight
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') setModalProject(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.paddingRight = prevBodyPadding
    }
  }, [modalProject])

  const renderTechIcon = (tech) => {
    if (tech.type === 'img' && tech.iconImg) {
      return <img src={tech.iconImg} alt={tech.name} className="tech-badge-img" />
    }
    if (tech.iconType === 'tailwind') {
      return (
        <svg className="tech-badge-svg" viewBox="0 0 24 24" fill="#38bdf8">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z" />
        </svg>
      )
    }
    if (tech.iconType === 'jwt') {
      return (
        <svg className="tech-badge-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" strokeLinecap="round" />
        </svg>
      )
    }
    if (tech.iconType === 'websocket') {
      return (
        <svg className="tech-badge-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="m4.93 4.93 4.24 4.24" />
          <path d="m14.83 9.17 4.24-4.24" />
          <path d="m14.83 14.83 4.24 4.24" />
          <path d="m9.17 14.83-4.24 4.24" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      )
    }
    if (tech.iconType === 'webrtc') {
      return (
        <svg className="tech-badge-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      )
    }
    return <span className="tech-badge-dot" />
  }

  return (
    <section id="projects" className="coverflow-projects-section" aria-label="Featured Projects">
      {/* Luminous Cyan & Indigo Ambient Horizon */}
      <div className="coverflow-aurora-top" aria-hidden="true" />
      <div className="coverflow-horizon-floor" aria-hidden="true" />

      <svg className="projects-ambient-swoosh-tl" viewBox="0 0 600 450" fill="none" aria-hidden="true">
        <path
          d="M-40 280C140 240 280 140 380 40C420 0 490 -40 560 -20"
          stroke="url(#projCfTlGrad)"
          strokeWidth="3.5"
        />
        <defs>
          <linearGradient id="projCfTlGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="projects-ambient-swoosh-br" viewBox="0 0 600 450" fill="none" aria-hidden="true">
        <path
          d="M60 460C180 420 360 380 460 260C540 160 580 80 640 40"
          stroke="url(#projCfBrGrad)"
          strokeWidth="3.5"
        />
        <defs>
          <linearGradient id="projCfBrGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      <div className="coverflow-container">
        {/* ====================================================================
            1. CENTERED LUMINOUS HEADER
            ==================================================================== */}
        <motion.div
          className="projects-header-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="projects-kicker-row">
            <span className="projects-kicker-line" />
            <span className="projects-kicker-text">MY WORK</span>
            <span className="projects-kicker-line projects-kicker-line-rev" />
          </div>

          <h2 className="projects-main-heading">
            Featured <span className="projects-title-cyan">Projects</span>
          </h2>

          <p className="projects-subtitle">
            Explore my flagship builds in an interactive <span className="projects-highlight-cyan">3D showcase</span> — click any side card to bring it center stage.
          </p>
        </motion.div>

        {/* ====================================================================
            2. 3D PERSPECTIVE COVERFLOW STAGE
            ==================================================================== */}
        <div className="coverflow-stage-wrapper">
          {projectsData.length > 1 && (
            <button
              type="button"
              className="coverflow-nav-arrow arrow-prev"
              onClick={() => stepSlide(-1)}
              aria-label="Previous project"
            >
              ‹
            </button>
          )}

          <div className="coverflow-3d-arena">
            {projectsData.map((project, idx) => {
              const slot = getRelativeSlot(idx)
              const isCenter = slot === 'center'

              return (
                <div
                  key={project.id}
                  className={`coverflow-card slot-${slot}`}
                  onClick={() => {
                    if (!isCenter) selectSlide(idx)
                  }}
                >
                  {/* Animated Luminous Border Sheen on Center Card */}
                  {isCenter && <div className="center-card-aura-ring" aria-hidden="true" />}

                  {/* Media Stage (Device Render or Live Video Walkthrough) */}
                  <div className="cf-card-media">
                    {isCenter && isVideoPlaying ? (
                      <div className="cf-video-wrap">
                        <video
                          key={project.videoSrc}
                          src={project.videoSrc}
                          autoPlay
                          controls
                          playsInline
                          className="cf-video-el"
                        />
                        <button
                          type="button"
                          className="cf-close-video-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            setIsVideoPlaying(false)
                          }}
                        >
                          ✕ Preview
                        </button>
                      </div>
                    ) : (
                      <>
                        <img
                          src={project.showcaseImage}
                          alt={`${project.title} — ${project.subtitle}`}
                          className="cf-card-img"
                          loading="lazy"
                        />
                        <div className="cf-media-vignette" aria-hidden="true" />

                        {!isCenter && (
                          <div className="cf-flank-overlay-hint">
                            <span>Click to Focus</span>
                          </div>
                        )}

                        {isCenter && (
                          <button
                            type="button"
                            className="cf-play-walkthrough-btn"
                            onClick={(e) => {
                              e.stopPropagation()
                              setIsVideoPlaying(true)
                            }}
                          >
                            <span className="cf-play-pulse-circle">▶</span>
                            <span>Watch Live Walkthrough</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Card Info Body */}
                  <div className="cf-card-body">
                    <div className="cf-meta-row">
                      <span className="cf-num-pill">{project.num}</span>
                      <span className="cf-category-text">{project.categoryBadge}</span>
                      {project.featured && (
                        <span className="cf-featured-tag">★ Featured</span>
                      )}
                    </div>

                    <div className="cf-title-block">
                      <h3 className="cf-title">{project.title}</h3>
                      <span className="cf-subtitle">{project.subtitle}</span>
                    </div>

                    <p className="cf-desc">{project.shortDesc}</p>

                    <div className="cf-tech-row">
                      {project.techStack.map((tech) => (
                        <div key={tech.name} className="cf-tech-chip">
                          {renderTechIcon(tech)}
                          <span>{tech.name}</span>
                        </div>
                      ))}
                    </div>

                    {isCenter && (
                      <div className="cf-actions-row">
                        <button
                          type="button"
                          className="btn-cf-primary"
                          onClick={(e) => {
                            e.stopPropagation()
                            openModal(project, 'overview')
                          }}
                        >
                          <span>Explore Case Study</span>
                          <span className="btn-arrow-move">→</span>
                        </button>

                        <button
                          type="button"
                          className="btn-cf-secondary"
                          onClick={(e) => {
                            e.stopPropagation()
                            openModal(project, 'hld')
                          }}
                        >
                          <span>HLD</span>
                        </button>

                        <button
                          type="button"
                          className="btn-cf-secondary"
                          onClick={(e) => {
                            e.stopPropagation()
                            openModal(project, 'lld')
                          }}
                        >
                          <span>LLD</span>
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-cf-secondary"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                          </svg>
                          <span>GitHub</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {projectsData.length > 1 && (
            <button
              type="button"
              className="coverflow-nav-arrow arrow-next"
              onClick={() => stepSlide(1)}
              aria-label="Next project"
            >
              ›
            </button>
          )}
        </div>

        {/* Bottom Dock Switcher Pills */}
        {centerProject && (
          <div className="coverflow-dock-bar">
            {projectsData.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`dock-project-pill ${idx === safeIndex ? 'active' : ''}`}
                onClick={() => selectSlide(idx)}
              >
                <span className="dock-pill-num">{p.num}</span>
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        )}

        {/* ====================================================================
            3. CASE STUDY MODAL (Portaled to document.body above all stacking contexts)
            ==================================================================== */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {modalProject && (
                <div className="project-modal-overlay" onClick={() => setModalProject(null)}>
              <motion.div
                className="project-modal-dialog"
                initial={{ opacity: 0, scale: 0.95, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 18 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="project-modal-header">
                  <div className="modal-header-left">
                    <span className="modal-eyebrow">{modalProject.num} • {modalProject.categoryBadge}</span>
                    <h3 className="modal-heading">{modalProject.title}</h3>
                    <span className="modal-sub">{modalProject.subtitle}</span>
                  </div>

                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setModalProject(null)}
                    aria-label="Close modal"
                  >
                    ✕
                  </button>
                </div>

                <div className="modal-tabs-bar">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'hld', label: 'HLD • High-Level Design' },
                    { id: 'lld', label: 'LLD • Low-Level Design' },
                    { id: 'video', label: '▶ Walkthrough' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`modal-nav-tab ${modalTab === tab.id ? 'active' : ''}`}
                      onClick={() => setModalTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="project-modal-body">
                  {modalTab === 'overview' && (
                    <div className="modal-overview-content">
                      <p className="modal-overview-lead">{modalProject.shortDesc}</p>

                      <div className="modal-meta-strip">
                        <div className="modal-meta-cell">
                          <span className="meta-k">Role</span>
                          <span className="meta-v">{modalProject.role}</span>
                        </div>
                        <div className="modal-meta-cell">
                          <span className="meta-k">Duration</span>
                          <span className="meta-v">{modalProject.duration}</span>
                        </div>
                        <div className="modal-meta-cell">
                          <span className="meta-k">Stack</span>
                          <span className="meta-v">{modalProject.techStack.slice(0, 3).map((t) => t.name).join(' • ')}</span>
                        </div>
                      </div>

                      <div className="modal-ps-grid">
                        <div className="modal-ps-card">
                          <span className="ps-tag ps-tag-red">Challenge</span>
                          <p>{modalProject.problemSolution.problem}</p>
                        </div>
                        <div className="modal-ps-card">
                          <span className="ps-tag ps-tag-cyan">Solution</span>
                          <p>{modalProject.problemSolution.solution}</p>
                        </div>
                      </div>

                      <div className="modal-learnings-block">
                        <h4 className="learnings-heading">Key Engineering Highlights</h4>
                        <ul className="learnings-list">
                          {modalProject.learnings.map((item, i) => (
                            <li key={i}>
                              <span className="learning-num">0{i + 1}</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {modalTab === 'hld' && (
                    <div className="modal-hld-view">
                      <div className="blueprint-banner-row">
                        <p className="modal-overview-lead">{modalProject.hld.summary}</p>
                        <button
                          type="button"
                          className={`trace-toggle-btn ${hldAutoPlay ? 'playing' : ''}`}
                          onClick={() => setHldAutoPlay((p) => !p)}
                        >
                          <span className="trace-dot" />
                          <span>{hldAutoPlay ? 'Auto-Tracing' : 'Trace Paused'}</span>
                        </button>
                      </div>

                      {/* Interactive Request Journey Flow Diagram */}
                      <div className="hld-journey-box">
                        <div className="hld-journey-header">
                          <span className="hld-journey-kicker">LIVE REQUEST JOURNEY (CLICK ANY NODE TO INSPECT)</span>
                          <span className="hld-journey-step-counter">
                            Hop 0{activeHldStep + 1} / 0{modalProject.hld.flow.length}
                          </span>
                        </div>

                        <div className="hld-flow-pipeline">
                          {modalProject.hld.flow.map((node, i) => {
                            const isNodeActive = activeHldStep === i
                            return (
                              <div key={node.layer} className="hld-flow-step-wrap">
                                <button
                                  type="button"
                                  className={`hld-flow-node ${isNodeActive ? 'is-active' : ''}`}
                                  onClick={() => {
                                    setActiveHldStep(i)
                                    setHldAutoPlay(false)
                                  }}
                                >
                                  <span className="hld-node-step">0{i + 1}</span>
                                  <div className="hld-node-title">{node.layer}</div>
                                  <div className="hld-node-detail">{node.detail}</div>
                                </button>
                                {i < modalProject.hld.flow.length - 1 && (
                                  <div className={`hld-beam-connector ${activeHldStep === i ? 'is-pulsing' : ''}`} aria-hidden="true">
                                    <span className="hld-beam-packet" />
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>

                        {/* Live Step Story Card */}
                        {modalProject.hld.flow[activeHldStep] && (
                          <motion.div
                            key={`${modalProject.id}-hop-${activeHldStep}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                            className="hld-story-spotlight"
                          >
                            <div className="story-top-line">
                              <span className="story-packet-badge">
                                ⚡ Payload: {modalProject.hld.flow[activeHldStep].packet}
                              </span>
                              <button
                                type="button"
                                className="story-next-btn"
                                onClick={() => {
                                  setHldAutoPlay(false)
                                  setActiveHldStep((prev) => (prev + 1) % modalProject.hld.flow.length)
                                }}
                              >
                                Next Hop →
                              </button>
                            </div>
                            <p className="story-what-happens">{modalProject.hld.flow[activeHldStep].story}</p>
                            <div className="story-why-row">
                              <span className="why-label">Why it matters:</span>
                              <span>{modalProject.hld.flow[activeHldStep].why}</span>
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* 4-Role RBAC Matrix (when available, e.g. RentEase) */}
                      {modalProject.hld.roles && (
                        <>
                          <h4 className="design-sub-heading">Role-Based Access Matrix (RBAC)</h4>
                          <div className="hld-roles-grid">
                            {modalProject.hld.roles.map((r) => (
                              <div key={r.role} className="hld-role-card">
                                <span className="hld-role-badge">{r.role}</span>
                                <p className="hld-role-scope">{r.scope}</p>
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {/* Core Components Grid */}
                      <h4 className="design-sub-heading">Core Architecture Modules</h4>
                      <div className="hld-components-grid">
                        {modalProject.hld.components.map((comp) => (
                          <div key={comp.name} className="hld-comp-card">
                            <div className="hld-comp-top">
                              <span className="hld-comp-name">{comp.name}</span>
                              <span className="hld-comp-badge">{comp.badge}</span>
                            </div>
                            <p className="hld-comp-desc">{comp.desc}</p>
                          </div>
                        ))}
                      </div>

                      {/* Scalability & Reliability */}
                      <h4 className="design-sub-heading">Scalability &amp; Reliability Guarantees</h4>
                      <ul className="learnings-list">
                        {modalProject.hld.scalability.map((item, i) => (
                          <li key={i}>
                            <span className="learning-num">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {modalTab === 'lld' && (
                    <div className="modal-lld-view">
                      {/* Visual Relation Map Banner */}
                      <div className="lld-relation-banner">
                        <span className="relation-kicker">ENTITY RELATION MAP</span>
                        <code className="relation-chain">{modalProject.lld.relations}</code>
                      </div>

                      {/* Interactive Database Schema Explorer */}
                      <h4 className="design-sub-heading">Interactive Schema Explorer (Select a Table)</h4>
                      <div className="lld-schema-explorer">
                        <div className="lld-table-tabs">
                          {modalProject.lld.entities.map((ent, idx) => (
                            <button
                              key={ent.table}
                              type="button"
                              className={`lld-table-tab-btn ${selectedEntityIdx === idx ? 'active' : ''}`}
                              onClick={() => setSelectedEntityIdx(idx)}
                            >
                              <span className="lld-table-icon">⊞</span>
                              <span>{ent.table}</span>
                            </button>
                          ))}
                        </div>

                        {modalProject.lld.entities[selectedEntityIdx] && (
                          <motion.div
                            key={modalProject.lld.entities[selectedEntityIdx].table}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="lld-table-inspector"
                          >
                            <div className="inspector-table-head">
                              <code>{modalProject.lld.entities[selectedEntityIdx].table}</code>
                              <span className="table-role-pill">
                                {modalProject.lld.entities[selectedEntityIdx].role}
                              </span>
                            </div>
                            <div className="lld-columns-list">
                              {modalProject.lld.entities[selectedEntityIdx].columns.map((col) => (
                                <div key={col.name} className="lld-col-row">
                                  <span className="col-name">{col.name}</span>
                                  <span className="col-type">{col.type}</span>
                                  {col.key ? (
                                    <span className={`col-key-badge ${col.key.startsWith('PK') ? 'key-pk' : col.key.startsWith('FK') ? 'key-fk' : 'key-idx'}`}>
                                      {col.key}
                                    </span>
                                  ) : (
                                    <span className="col-key-empty">—</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Interactive API & Protocol Inspector with Live JSON Payload */}
                      <h4 className="design-sub-heading">Interactive API &amp; Protocol Contracts (Click to Inspect Payload)</h4>
                      <div className="lld-api-playground">
                        <div className="lld-endpoints-list">
                          {modalProject.lld.endpoints.map((ep, idx) => (
                            <button
                              key={ep.path}
                              type="button"
                              className={`lld-endpoint-row ${selectedEndpointIdx === idx ? 'is-selected' : ''}`}
                              onClick={() => setSelectedEndpointIdx(idx)}
                            >
                              <span className={`lld-method-badge method-${ep.method.toLowerCase()}`}>
                                {ep.method}
                              </span>
                              <code className="lld-endpoint-path">{ep.path}</code>
                              <span className="lld-endpoint-desc">{ep.desc}</span>
                            </button>
                          ))}
                        </div>

                        {modalProject.lld.endpoints[selectedEndpointIdx] && (
                          <motion.div
                            key={modalProject.lld.endpoints[selectedEndpointIdx].path}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="lld-payload-terminal"
                          >
                            <div className="payload-pane">
                              <span className="payload-pane-label">REQUEST PAYLOAD</span>
                              <pre>{modalProject.lld.endpoints[selectedEndpointIdx].request}</pre>
                            </div>
                            <div className="payload-pane">
                              <span className="payload-pane-label response-label">SERVER RESPONSE</span>
                              <pre>{modalProject.lld.endpoints[selectedEndpointIdx].response}</pre>
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Design Patterns & Engineering Decisions */}
                      <h4 className="design-sub-heading">Core Design Patterns &amp; Algorithms</h4>
                      <div className="lld-patterns-grid">
                        {modalProject.lld.patterns.map((pat, i) => (
                          <div key={pat.title} className="lld-pattern-card">
                            <span className="learning-num">0{i + 1}</span>
                            <div>
                              <div className="pattern-title">{pat.title}</div>
                              <p className="pattern-detail">{pat.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {modalTab === 'video' && (
                    <div className="modal-video-stage">
                      <video
                        key={modalProject.videoSrc}
                        src={modalProject.videoSrc}
                        autoPlay
                        controls
                        playsInline
                        className="modal-video-player"
                      />
                    </div>
                  )}
                </div>

                <div className="project-modal-footer">
                  <div className="cf-tech-row">
                    {modalProject.techStack.map((tech) => (
                      <div key={tech.name} className="cf-tech-chip">
                        {renderTechIcon(tech)}
                        <span>{tech.name}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={modalProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cf-primary"
                  >
                    <span>View on GitHub</span>
                    <span>↗</span>
                  </a>
                </div>
              </motion.div>
            </div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </div>
    </section>
  )
}
