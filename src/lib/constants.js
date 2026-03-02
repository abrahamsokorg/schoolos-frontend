export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1'

export const ROLES = {
  OWNER: 'owner',
  PRINCIPAL: 'principal',
  HEADMASTER: 'headmaster',
  ADMINISTRATOR: 'administrator',
  TEACHER: 'teacher',
  ACCOUNTANT: 'accountant',
  BURSAR: 'bursar',
  TRANSPORT_OFFICER: 'transport_officer',
  PARENT: 'parent',
}

export const ADMIN_ROLES = [
  'owner', 'principal', 'headmaster', 'administrator'
]

export const FINANCE_ROLES = [
  'owner', 'principal', 'headmaster', 'accountant', 'bursar'
]

export const APPROVER_ROLES = [
  'owner', 'principal', 'headmaster'
]