import client from './client'

export const studentsApi = {
  list: (schoolId, params) =>
    client.get(`/${schoolId}/students/`, { params }),
  create: (schoolId, data) =>
    client.post(`/${schoolId}/students/`, data),
  getDetail: (schoolId, studentId) =>
    client.get(`/${schoolId}/students/${studentId}/`),
  update: (schoolId, studentId, data) =>
    client.patch(`/${schoolId}/students/${studentId}/`, data),
  withdraw: (schoolId, studentId, reason) =>
    client.delete(`/${schoolId}/students/${studentId}/`, { data: { reason } }),
  linkGuardian: (schoolId, studentId, data) =>
    client.post(`/${schoolId}/students/${studentId}/guardians/`, data),
  myChildren: () => client.get('/my-children/'),
}