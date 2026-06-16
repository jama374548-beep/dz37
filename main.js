class Person {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }

  print() {
    console.log(`Имя: ${this.name}`);
    console.log(`Фамилия: ${this.surname}`);
  }
}

class User extends Person {
  constructor(name, surname, password) {
    super(name, surname);
    this._password = password;
  }

  print() {
    const password = prompt('Введите пароль');

    if (password === this._password) {
      super.print();
    } else {
      console.log('Неверный пароль');
    }
  }
}


const user = new User('Иван', 'Иванов', '12345');
user.print();