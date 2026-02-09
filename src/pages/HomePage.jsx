import React from 'react'
import { Link } from 'react-router-dom'

const contacts = [
    { id: 1, name: 'Каниет', phone: '+996 706 494 603' },
    { id: 2, name: 'Айдеми', phone: '+996 770 002 050' },
    { id: 3, name: 'Раяна', phone: '+996 559 101 089' },
    { id: 4, name: 'Фаризат', phone: '+996 700 777 888' }
]

export function HomePage() {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Контакты</h1>
                <Link
                    to="/contact"
                    className="bg-black text-white px-4 py-2 rounded-2xl hover:opacity-80 transition"
                >
                    Добавить контакт
                </Link>
            </div>


            <div className="grid md:grid-cols-3 gap-6">
                {contacts.map(contact => (
                    <div
                        key={contact.id}
                        className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
                    >
                        <h2 className="text-xl font-semibold mb-2">{contact.name}</h2>
                        <p className="text-gray-600 mb-4">{contact.phone}</p>
                        <Link
                            to={`/detail/${contact.id}`}
                            className="text-blue-600 hover:underline"
                        >
                            Подробнее
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}