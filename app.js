const h = React.createElement

const students = [
  {name: "Ксения Иванова", group: "ИС-21", specialty: "Информационные системы", year: 2},
  {name: "Илья Орлов", group: "ПО-31", specialty: "Программирование", year: 3},
  {name: "Анна Белова", group: "ДИ-11", specialty: "Графический дизайн", year: 1}
]

function StudentCard({student}) {
  return h("article", null,
    h("span", {className: "avatar"}, student.name.split(" ").map(word => word[0]).join("")),
    h("h2", null, student.name),
    h("p", null, "Группа: ", student.group),
    h("p", null, "Специальность: ", student.specialty),
    h("p", null, "Курс: ", student.year)
  )
}

const products = [
  {name: "Ноутбук", category: "Компьютеры", price: 89000, available: true, info: "Экран 15,6 дюйма, 16 ГБ оперативной памяти."},
  {name: "Наушники", category: "Аудио", price: 4500, available: true, info: "Беспроводные, до 30 часов работы."},
  {name: "Монитор", category: "Электроника", price: 18500, available: false, info: "Диагональ 24 дюйма, частота 144 Гц."},
  {name: "Мышь", category: "Периферия", price: 1900, available: true, info: "Беспроводная мышь с шестью кнопками."}
]

function ProductCard({product}) {
  const [open, setOpen] = React.useState(false)
  return h("article", null,
    h("h2", null, product.name),
    h("p", null, "Категория: ", product.category),
    h("strong", null, product.price.toLocaleString("ru-RU"), " ₽"),
    h("p", {className: product.available ? "yes" : "no"},
      product.available ? "В наличии" : "Нет в наличии"),
    h("button", {onClick: () => setOpen(!open)}, open ? "Скрыть" : "Подробнее"),
    open && h("p", null, product.info)
  )
}

function ProductList() {
  return h("div", {className: "grid products"},
    products.map(product => h(ProductCard, {key: product.name, product}))
  )
}

const days = [
  {name: "Понедельник", lessons: [
    ["09:00–10:30", "React", "Иванов И. И.", 305],
    ["10:40–12:10", "Базы данных", "Петрова А. А.", 214]
  ]},
  {name: "Вторник", lessons: [
    ["09:00–10:30", "Математика", "Смирнова Е. В.", 102],
    ["10:40–12:10", "Алгоритмы", "Орлов В. П.", 310]
  ]},
  {name: "Среда", lessons: [
    ["10:40–12:10", "Английский язык", "Белова О. Н.", 201],
    ["12:40–14:10", "Веб-дизайн", "Соколов А. С.", 307]
  ]}
]

function Lesson({lesson}) {
  const [time, subject, teacher, room] = lesson
  return h("section", null,
    h("b", null, time),
    h("h3", null, subject),
    h("p", null, teacher, " · ауд. ", room)
  )
}

function Day({day}) {
  return h("article", null,
    h("h2", null, day.name),
    day.lessons.map(lesson => h(Lesson, {key: lesson[0], lesson}))
  )
}

function Schedule() {
  return h("div", {className: "grid"},
    days.map(day => h(Day, {key: day.name, day}))
  )
}

function App() {
  const [page, setPage] = React.useState(Number(location.hash.slice(1)) || 1)
  const titles = ["Студенты", "Товары", "Расписание"]
  return h("main", null,
    h("nav", null, titles.map((title, i) =>
      h("button", {key: title, className: page === i + 1 ? "active" : "",
        onClick: () => setPage(i + 1)}, title)
    )),
    h("h1", null, titles[page - 1]),
    page === 1 && h("div", {className: "grid"},
      students.map(student => h(StudentCard, {key: student.name, student}))),
    page === 2 && h(ProductList),
    page === 3 && h(Schedule)
  )
}

ReactDOM.render(h(App), document.getElementById("root"))
