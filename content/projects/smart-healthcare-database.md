---
id: 7
title: "Smart Healthcare Database Management System"
description: "A MySQL schema connects 16 tables through 17 foreign key constraints for a hospital network."
techStack: ["MySQL 8","SQL","MySQL Workbench"]
link: /projects/smart-healthcare-database
github: https://github.com/erenhasankasap/Database-Management-Course-Project
---

## Following a visit

The appointment connects a patient and a doctor. Prescriptions, lab results and billing reference that appointment, so each record can be traced back to a visit. Billing also references the hospital.

## Mapping relationships

Doctors belong to departments, which belong to hospitals. A junction table links doctors to specialties, allowing multiple specialties per doctor. The course repository includes the Workbench model, schema and sample data.
