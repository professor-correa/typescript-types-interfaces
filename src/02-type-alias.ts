type Id = number | string

type Status = 'active' | 'inactive' | 'pending'

type Student = {
  id: Id
  name: string
  status: Status
  email?: string
}

const student: Student = {
  id: 1,
  name: 'Ana',
  status: 'active',
}

function describe(s: Student): string {
  return `${s.name} (${s.status})`
}

console.log(describe(student))

export type { Student }
