const GRADE_KEY = 'zixue:v1:grade'
const SUBJECT_KEY = 'zixue:v1:subject'

export function getLastGrade(): string {
  try {
    return localStorage.getItem(GRADE_KEY) || ''
  } catch {
    return ''
  }
}

export function setLastGrade(id: string) {
  try {
    localStorage.setItem(GRADE_KEY, id)
  } catch {
    /* ignore */
  }
}

export function getLastSubject(): string {
  try {
    return localStorage.getItem(SUBJECT_KEY) || ''
  } catch {
    return ''
  }
}

export function setLastSubject(id: string) {
  try {
    localStorage.setItem(SUBJECT_KEY, id)
  } catch {
    /* ignore */
  }
}
