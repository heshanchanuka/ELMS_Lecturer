// ============================================
// API Service Layer - Ready for Spring Boot Integration
// ============================================
// When connecting to Spring Boot, replace the mock data returns
// with actual axios/fetch calls to your REST API endpoints
// Example: const response = await axios.get(`${BASE_URL}/students`);
 
const BASE_URL = 'http://localhost:8080/api'; // Spring Boot server URL
 
// ============================================
// STUDENTS API
// ============================================
export const StudentService = {
    // GET all students
    getAll: async () => {
        // TODO: Replace with axios.get(`${BASE_URL}/students`)
        return [
            { id: 1, studentId: 'STU001', firstName: 'Kasun', lastName: 'Perera', email: 'kasun@university.edu', course: 'BSc Electronics', year: '2nd Year', status: 'Active' },
            { id: 2, studentId: 'STU002', firstName: 'Nimal', lastName: 'Silva', email: 'nimal@university.edu', course: 'BSc Electronics', year: '2nd Year', status: 'Active' },
            { id: 3, studentId: 'STU003', firstName: 'Sanduni', lastName: 'Fernando', email: 'sanduni@university.edu', course: 'BSc Electronics', year: '3rd Year', status: 'Active' },
            { id: 4, studentId: 'STU004', firstName: 'Dilshan', lastName: 'Jayawardena', email: 'dilshan@university.edu', course: 'BSc Electronics', year: '1st Year', status: 'Inactive' },
            { id: 5, studentId: 'STU005', firstName: 'Sachini', lastName: 'Bandara', email: 'sachini@university.edu', course: 'BSc Electronics', year: '2nd Year', status: 'Active' },
        ];
    },
 
    // GET single student by ID
    getById: async (id) => {
        // TODO: Replace with axios.get(`${BASE_URL}/students/${id}`)
        const students = await StudentService.getAll();
        return students.find(s => s.id === parseInt(id));
    },
 
    // POST create new student
    create: async (studentData) => {
        // TODO: Replace with axios.post(`${BASE_URL}/students`, studentData)
        console.log('Creating student:', studentData);
        return { success: true, message: 'Student created successfully' };
    },
 
    // PUT update student
    update: async (id, studentData) => {
        // TODO: Replace with axios.put(`${BASE_URL}/students/${id}`, studentData)
        console.log('Updating student:', id, studentData);
        return { success: true, message: 'Student updated successfully' };
    },
 
    // DELETE student
    delete: async (id) => {
        // TODO: Replace with axios.delete(`${BASE_URL}/students/${id}`)
        console.log('Deleting student:', id);
        return { success: true, message: 'Student deleted successfully' };
    }
};
 
// ============================================
// LAB SESSIONS API
// ============================================
export const LabSessionService = {
    getAll: async () => {
        // TODO: Replace with axios.get(`${BASE_URL}/lab-sessions`)
        return [
            { id: 1, title: 'Circuit Design Basics', labRoom: 'Lab A-101', date: '2025-02-10', startTime: '09:00', endTime: '11:00', maxStudents: 30, enrolled: 25, status: 'Upcoming' },
            { id: 2, title: 'Digital Electronics Lab', labRoom: 'Lab A-102', date: '2025-02-11', startTime: '14:00', endTime: '16:00', maxStudents: 25, enrolled: 25, status: 'Full' },
            { id: 3, title: 'Microprocessor Programming', labRoom: 'Lab B-201', date: '2025-02-12', startTime: '10:00', endTime: '12:00', maxStudents: 20, enrolled: 18, status: 'Upcoming' },
            { id: 4, title: 'Signal Processing', labRoom: 'Lab A-101', date: '2025-02-08', startTime: '09:00', endTime: '11:00', maxStudents: 30, enrolled: 28, status: 'Completed' },
        ];
    },
 
    getById: async (id) => {
        const sessions = await LabSessionService.getAll();
        return sessions.find(s => s.id === parseInt(id));
    },
 
    create: async (sessionData) => {
        // TODO: Replace with axios.post(`${BASE_URL}/lab-sessions`, sessionData)
        console.log('Creating lab session:', sessionData);
        return { success: true, message: 'Lab session created successfully' };
    },
 
    update: async (id, sessionData) => {
        // TODO: Replace with axios.put(`${BASE_URL}/lab-sessions/${id}`, sessionData)
        console.log('Updating lab session:', id, sessionData);
        return { success: true, message: 'Lab session updated successfully' };
    },
 
    delete: async (id) => {
        // TODO: Replace with axios.delete(`${BASE_URL}/lab-sessions/${id}`)
        console.log('Deleting lab session:', id);
        return { success: true, message: 'Lab session deleted successfully' };
    }
};
 
// ============================================
// ATTENDANCE API
// ============================================
export const AttendanceService = {
    getBySession: async (sessionId) => {
        // TODO: Replace with axios.get(`${BASE_URL}/attendance/session/${sessionId}`)
        console.log('Fetching attendance for session:', sessionId);
        return [
            { id: 1, visibleId: 'STU001', studentName: 'Kasun Perera', status: 'Present', checkInTime: '09:05' },
            { id: 2, visibleId: 'STU002', studentName: 'Nimal Silva', status: 'Present', checkInTime: '09:02' },
            { id: 3, visibleId: 'STU003', studentName: 'Sanduni Fernando', status: 'Absent', checkInTime: '-' },
            { id: 4, visibleId: 'STU005', studentName: 'Sachini Bandara', status: 'Late', checkInTime: '09:25' },
        ];
    },
 
    markAttendance: async (sessionId, studentId, status) => {
        // TODO: Replace with axios.post(`${BASE_URL}/attendance`, { sessionId, studentId, status })
        console.log('Marking attendance:', { sessionId, studentId, status });
        return { success: true };
    }
};
 
// ============================================
// RESOURCES API (Lab Materials & Equipment)
// ============================================
export const ResourceService = {
    // Lab Materials (PDFs)
    getMaterials: async () => {
        // TODO: Replace with axios.get(`${BASE_URL}/materials`)
        return [
            { id: 1, title: 'Circuit Design Manual', type: 'PDF', size: '2.5 MB', uploadDate: '2025-01-15', downloads: 45 },
            { id: 2, title: 'Lab Safety Guidelines', type: 'PDF', size: '1.2 MB', uploadDate: '2025-01-10', downloads: 120 },
            { id: 3, title: 'Microprocessor Reference', type: 'PDF', size: '5.8 MB', uploadDate: '2025-01-20', downloads: 32 },
        ];
    },
 
    uploadMaterial: async (file, title) => {
        // TODO: Replace with axios.post(`${BASE_URL}/materials/upload`, formData)
        console.log('Uploading material:', title, file);
        return { success: true, message: 'Material uploaded successfully' };
    },
 
    deleteMaterial: async (id) => {
        // TODO: Replace with axios.delete(`${BASE_URL}/materials/${id}`)
        console.log('Deleting material:', id);
        return { success: true };
    },
 
    // Equipment Inventory
    getEquipment: async () => {
        // TODO: Replace with axios.get(`${BASE_URL}/equipment`)
        return [
            { id: 1, name: 'Oscilloscope', model: 'Tektronix TBS1052B', quantity: 15, available: 12, status: 'Good' },
            { id: 2, name: 'Multimeter', model: 'Fluke 117', quantity: 30, available: 28, status: 'Good' },
            { id: 3, name: 'Function Generator', model: 'Rigol DG1022', quantity: 10, available: 8, status: 'Good' },
            { id: 4, name: 'Power Supply', model: 'GW Instek GPS-3030D', quantity: 20, available: 15, status: 'Maintenance' },
            { id: 5, name: 'Soldering Station', model: 'Weller WE1010', quantity: 25, available: 22, status: 'Good' },
        ];
    },
 
    updateEquipment: async (id, data) => {
        // TODO: Replace with axios.put(`${BASE_URL}/equipment/${id}`, data)
        console.log('Updating equipment:', id, data);
        return { success: true };
    }
};
 
// ============================================
// DASHBOARD STATS API
// ============================================
export const DashboardService = {
    getStats: async () => {
        // TODO: Replace with axios.get(`${BASE_URL}/dashboard/stats`)
        return {
            totalStudents: 156,
            activeLabSessions: 4,
            pendingAssessments: 12,
            equipmentItems: 100
        };
    }
};
 
// ============================================
// AUTH API
// ============================================
export const AuthService = {
    login: async (email, password) => {
        // TODO: Replace with axios.post(`${BASE_URL}/auth/login`, { email, password })
        console.log('Login attempt:', email);
        if (email === 'lecturer@university.edu' && password === 'password123') {
            return { 
                success: true, 
                user: { id: 1, name: 'Dr. Smith', email: email, role: 'Lecturer' },
                token: 'mock-jwt-token'
            };
        }
        return { success: false, message: 'Invalid credentials' };
    },
 
    logout: async () => {
        // TODO: Replace with axios.post(`${BASE_URL}/auth/logout`)
        console.log('Logging out');
        return { success: true };
    },
 
    updateProfile: async (profileData) => {
        // TODO: Replace with axios.put(`${BASE_URL}/auth/profile`, profileData)
        console.log('Updating profile:', profileData);
        return { success: true, message: 'Profile updated successfully' };
    },
 
    changePassword: async (oldPassword, newPassword) => {
        // TODO: Replace with axios.put(`${BASE_URL}/auth/change-password`, { oldPassword, newPassword })
        console.log('Changing password', { oldPassword, newPassword });
        return { success: true, message: 'Password changed successfully' };
    }
};
 
