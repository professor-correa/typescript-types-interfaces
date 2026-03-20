interface Person {
  name: string
  email: string
}

interface Teacher extends Person {
  subjects: string[]
}

const teacher: Teacher = {
  name: 'Lucas',
  email: 'professor@escola.com',
  subjects: ['Front-end', 'Acessibilidade'],
}

interface Course {
  title: string
  hours: number
  describe(): string
}

class WebCourse implements Course {
  constructor(public title: string, public hours: number) {}

  describe(): string {
    return `${this.title} - ${this.hours}h`
  }
}

console.log(teacher.subjects)
console.log(new WebCourse('Web Básica', 40).describe())

export {}
