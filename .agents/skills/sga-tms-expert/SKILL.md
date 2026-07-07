---
name: sga_tms_expert
description: Guidelines and architectural design for building a Warehouse Management System (SGA) and Transport Management System (TMS) inspired by Gestpark (iXnet).
---

# SGA & TMS Expert (Gestpark-Inspired)

This skill guides the design, structure, and implementation of a Warehouse (SGA/YMS) and Transportation (TMS) Management System modeled after ixnet's Gestpark.

## Core Features & Modules

1. **Gestión de Campa / Patio (Yard Management System - YMS)**:
   - Visual map of the yard (Grid/Map layout of parking spaces/bays).
   - Real-time location assignment and occupancy tracking.
   - Entry/Exit validation and driver flow control.

2. **Gestión de Servicios (Workshop / Valet)**:
   - Creation of work orders for vehicle preparation, washing, repairs, or retrofits.
   - Status tracking (Pending, In Progress, Completed).

3. **Inspecciones de Calidad (Quality & Damage Control)**:
   - Mobile-first inspection sheets to report damages (e.g. scratches, dents) with coordinates on a vehicle mockup.
   - Photo attachment placeholders and digital signatures.

4. **TMS (Transport Management System)**:
   - Planning loading/unloading orders for carriers.
   - Routing, driver allocation, and gate/dock scheduling.

## Design System & UX Principles

To match a modern, premium standard:
- **Palette**: Dark slate `#0f172a` primary background, electric blue `#2563eb` and cyan `#06b6d4` for highlights, soft emerald for success states, and amber/red for damages and warnings.
- **Micro-interactions**: Interactive grid layouts where vehicles can be moved or inspected easily.
- **Mobile-first approach**: For yard operators doing inspections and location assignments on the ground.
