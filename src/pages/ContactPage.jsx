import React from 'react'
import { Link } from 'react-router-dom'

export function ContactPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6">Создать контакт</h1>
                <form className="space-y-4">
                    <input
                        type="text"
                        placeholder="Имя"
                        className="w-full border p-3 rounded-xl"
                    />
                    <input
                        type="text"
                        placeholder="Телефон"
                        className="w-full border p-3 rounded-xl"
                    />
                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 rounded-xl hover:opacity-80 transition"
                    >
                        Сохранить
                    </button>
                </form>
                <Link
                    to="/"
                    className="block text-center mt-4 text-gray-600 hover:underline"
                >
                    Вернуться на главную
                </Link>
            </div>
        </div>
    )
}