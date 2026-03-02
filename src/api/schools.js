import client from './client'

export const schoolsApi = {
  create: (data) => client.post('/schools/', data),
  mySchools: () => client.get('/schools/my-schools/'),
  getDetail: (id) => client.get(`/schools/${id}/`),
  update: (id, data) => client.patch(`/schools/${id}/`, data),
  getMembers: (id) => client.get(`/schools/${id}/members/`),
  invite: (id, data) => client.post(`/schools/${id}/invite/`, data),
}