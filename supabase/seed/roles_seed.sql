-- =============================================================
-- Seed: System Roles from TVTC Document (28 roles)
-- =============================================================

-- Tier 0: Governance
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('council_chair', 'رئيس مجلس المنشأة التدريبية', 'Council Chair', 'governance', NULL, true),
('council_secretary', 'أمين المجلس', 'Council Secretary', 'governance', 'council_chair', true);

-- Tier 1: Executive
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('dean', 'عميد الكلية', 'College Dean', 'executive', 'council_chair', true),
('institute_director', 'مدير المعهد', 'Institute Director', 'executive', 'council_chair', true),
('secretary', 'سكرتير', 'Secretary', 'executive', 'dean', true);

-- Tier 2: Vice-Deanships & Directors
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('vd_trainers', 'وكيل شؤون المدربين', 'Vice-Dean Trainers Affairs', 'vice_dean', 'dean', true),
('vd_trainees', 'وكيل شؤون المتدربين', 'Vice-Dean Trainees Affairs', 'vice_dean', 'dean', true),
('vd_quality', 'وكيل الجودة', 'Vice-Dean Quality', 'vice_dean', 'dean', true),
('dir_support_services', 'مدير الخدمات المساندة', 'Director of Support Services', 'vice_dean', 'dean', true);

-- Tier 3: Department Heads & Coordinators
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('dept_head_training', 'رئيس القسم التدريبي', 'Training Dept Head', 'department', 'vd_trainers', true),
('dept_head_elearning', 'رئيس قسم التدرب الإلكتروني', 'E-Learning Dept Head', 'department', 'vd_trainers', true),
('coord_curriculum', 'منسق وحدة المناهج والإشراف', 'Curriculum Coordinator', 'department', 'vd_trainers', true),
('dept_head_prison_training', 'رئيس قسم تدريب البنات بالسجون', 'Prison Training Dept Head', 'department', 'vd_trainers', true),
('dept_head_admissions', 'رئيس قسم القبول والتسجيل', 'Admissions Dept Head', 'department', 'vd_trainees', true),
('coord_counseling', 'منسق وحدة الخدمات الإرشادية', 'Counseling Coordinator', 'department', 'vd_trainees', true),
('coord_activities', 'منسق وحدة الأنشطة', 'Activities Coordinator', 'department', 'vd_trainees', true),
('dept_head_career', 'رئيس قسم التنسيق الوظيفي', 'Career Coordination Dept Head', 'department', 'vd_trainees', true),
('coord_career', 'منسق وحدة التنسيق الوظيفي', 'Career Coordinator', 'department', 'dept_head_career', true),
('coord_coop_training', 'منسق وحدة التدريب التعاوني', 'Coop Training Coordinator', 'department', 'vd_trainees', true),
('dept_head_finance', 'رئيس قسم الشؤون المالية', 'Finance Dept Head', 'department', 'dir_support_services', true),
('dept_head_admin', 'رئيس قسم الشؤون الإدارية', 'Admin Dept Head', 'department', 'dir_support_services', true),
('dept_head_general_services', 'رئيس قسم الخدمات العامة', 'General Services Dept Head', 'department', 'dir_support_services', true),
('coord_quality', 'منسق وحدة ضبط الجودة', 'Quality Control Coordinator', 'department', 'vd_quality', true),
('head_research_center', 'رئيس مركز البحث والابتكار', 'Research Center Head', 'department', 'dean', true),
('head_community_center', 'رئيس مركز خدمة المجتمع', 'Community Service Center Head', 'department', 'dean', true),
('coord_oversight', 'منسق وحدة الرقابة', 'Oversight Coordinator', 'department', 'dean', true),
('coord_comms', 'منسق وحدة الاتصال المؤسسي', 'Communications Coordinator', 'department', 'dean', true),
('coord_it', 'منسق وحدة تقنية المعلومات', 'IT Coordinator', 'department', 'dean', true);

-- Tier 4: Operational Staff
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('accountant', 'محاسب', 'Accountant', 'staff', 'dept_head_finance', true),
('warehouse_keeper', 'أمين مستودع', 'Warehouse Keeper', 'staff', 'dept_head_finance', true),
('cashier', 'أمين صندوق', 'Cashier', 'staff', 'dept_head_finance', true),
('coord_admin_comms', 'منسق وحدة الاتصالات الإدارية', 'Admin Communications Coordinator', 'staff', 'dept_head_admin', true),
('hr_auditor', 'مدقق شؤون موظفين', 'HR Auditor', 'staff', 'dept_head_admin', true),
('coord_security', 'منسق وحدة الأمن', 'Security Coordinator', 'staff', 'dept_head_general_services', true),
('coord_facilities', 'منسق وحدة المرافق والصيانة', 'Facilities Coordinator', 'staff', 'dept_head_general_services', true),
('coord_health_safety', 'منسق وحدة الصحة والسلامة', 'Health & Safety Coordinator', 'staff', 'dept_head_general_services', true),
('doctor', 'طبيب', 'Doctor', 'staff', 'dept_head_general_services', true);

-- Special roles
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('trainee', 'متدرب', 'Trainee', 'staff', NULL, true),
('super_admin', 'مدير النظام', 'System Admin', 'governance', NULL, true);

-- =============================================================
-- Seed: Core Permissions (modular, granular)
-- =============================================================

-- Governance permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('governance', 'create', 'council_meeting', 'إنشاء اجتماع مجلس', 'Create council meeting', 'admin'),
('governance', 'read', 'council_meeting', 'عرض اجتماعات المجلس', 'View council meetings', 'admin'),
('governance', 'approve', 'council_decision', 'اعتماد قرار المجلس', 'Approve council decision', 'admin'),
('governance', 'create', 'agenda_item', 'إضافة بند لجدول الأعمال', 'Add agenda item', 'admin'),
('governance', 'approve', 'operational_plan', 'اعتماد الخطة التشغيلية', 'Approve operational plan', 'admin'),
('governance', 'approve', 'admission_plan', 'اعتماد خطة القبول', 'Approve admission plan', 'admin'),
('governance', 'approve', 'graduation_results', 'اعتماد نتائج الخريجين', 'Approve graduation results', 'admin'),
('governance', 'approve', 'coop_training_plan', 'اعتماد خطة التدريب التعاوني', 'Approve coop training plan', 'admin');

-- Deanship permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('deanship', 'approve', 'leave_request', 'اعتماد الإجازات', 'Approve leave requests', 'admin'),
('deanship', 'create', 'committee', 'تشكيل لجنة', 'Form committee', 'admin'),
('deanship', 'approve', 'performance_eval', 'اعتماد تقييم الأداء', 'Approve performance evaluation', 'admin'),
('deanship', 'create', 'internal_assignment', 'إصدار قرار تكليف داخلي', 'Create internal assignment', 'admin'),
('deanship', 'approve', 'training_schedule', 'اعتماد الجداول التدريبية', 'Approve training schedules', 'admin'),
('deanship', 'nominate', 'leadership', 'ترشيح الوكلاء ورؤساء الأقسام', 'Nominate vice-deans and dept heads', 'admin');

-- Financial permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('finance', 'approve', 'travel_order', 'إصدار أمر الإركاب', 'Issue travel order', 'financial'),
('finance', 'approve', 'direct_purchase', 'اعتماد التأمين المباشر', 'Approve direct purchase', 'financial'),
('finance', 'approve', 'scrap_sale', 'اعتماد بيع الرجيع', 'Approve scrap sale', 'financial'),
('finance', 'create', 'transaction', 'إنشاء معاملة مالية', 'Create financial transaction', 'financial'),
('finance', 'read', 'budget', 'عرض الميزانية', 'View budget', 'financial'),
('finance', 'create', 'purchase_order', 'إنشاء أمر شراء', 'Create purchase order', 'financial'),
('finance', 'approve', 'purchase_order', 'اعتماد أمر شراء', 'Approve purchase order', 'financial'),
('finance', 'manage', 'warehouse', 'إدارة المستودع', 'Manage warehouse', 'financial'),
('finance', 'manage', 'cashier', 'إدارة الصندوق', 'Manage cashier', 'financial');

-- Admissions permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('admissions', 'create', 'application', 'إنشاء طلب قبول', 'Create application', 'admin'),
('admissions', 'approve', 'enrollment', 'اعتماد التسجيل', 'Approve enrollment', 'admin'),
('admissions', 'approve', 'transfer', 'اعتماد التحويل', 'Approve transfer', 'admin'),
('admissions', 'approve', 're_enrollment', 'اعتماد إعادة القيد', 'Approve re-enrollment', 'admin'),
('admissions', 'create', 'graduation', 'إصدار شهادة تخرج', 'Issue graduation certificate', 'admin');

-- Trainees permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('trainees', 'read', 'trainee_record', 'عرض سجل المتدرب', 'View trainee record', 'admin'),
('trainees', 'update', 'trainee_record', 'تعديل سجل المتدرب', 'Update trainee record', 'admin'),
('trainees', 'create', 'disciplinary_action', 'إصدار إجراء تأديبي', 'Create disciplinary action', 'admin');

-- HR permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('hr', 'create', 'employee', 'إضافة موظف', 'Add employee', 'admin'),
('hr', 'read', 'employee', 'عرض بيانات الموظفين', 'View employees', 'admin'),
('hr', 'manage', 'attendance', 'إدارة الحضور والانصراف', 'Manage attendance', 'admin'),
('hr', 'manage', 'training_needs', 'إدارة الاحتياجات التدريبية', 'Manage training needs', 'admin');

-- Tasks permissions (universal)
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('tasks', 'create', 'task', 'إنشاء مهمة', 'Create task', 'admin'),
('tasks', 'read', 'task', 'عرض المهام', 'View tasks', 'admin'),
('tasks', 'update', 'task', 'تحديث مهمة', 'Update task', 'admin'),
('tasks', 'assign', 'task', 'تعيين مهمة', 'Assign task', 'admin');

-- Reports permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('reports', 'create', 'report', 'إنشاء تقرير', 'Create report', 'admin'),
('reports', 'read', 'report', 'عرض التقارير', 'View reports', 'admin'),
('reports', 'read', 'kpi', 'عرض مؤشرات الأداء', 'View KPIs', 'admin');

-- Dashboards permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('dashboards', 'read', 'dashboard', 'عرض لوحة المعلومات', 'View dashboard', 'admin'),
('dashboards', 'manage', 'dashboard', 'إدارة لوحة المعلومات', 'Manage dashboard', 'admin');

-- General services
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('general_services', 'create', 'maintenance_request', 'إنشاء طلب صيانة', 'Create maintenance request', 'admin'),
('general_services', 'manage', 'safety', 'إدارة السلامة', 'Manage safety', 'admin'),
('general_services', 'manage', 'security', 'إدارة الأمن', 'Manage security', 'admin'),
('general_services', 'manage', 'clinic', 'إدارة العيادة', 'Manage clinic', 'admin');

-- Cooperative training
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('coop_training', 'create', 'placement', 'إنشاء تعيين تدريب تعاوني', 'Create coop placement', 'admin'),
('coop_training', 'manage', 'company', 'إدارة شركات التدريب', 'Manage training companies', 'admin'),
('coop_training', 'create', 'evaluation', 'إنشاء تقييم تدريب تعاوني', 'Create coop evaluation', 'admin');

-- AI & Chatbot
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('ai', 'use', 'chatbot', 'استخدام الشات بوت', 'Use chatbot', 'technical'),
('ai', 'read', 'analytics', 'عرض تحليلات الذكاء الاصطناعي', 'View AI analytics', 'technical'),
('ai', 'manage', 'ai_config', 'إدارة إعدادات الذكاء الاصطناعي', 'Manage AI config', 'technical');
