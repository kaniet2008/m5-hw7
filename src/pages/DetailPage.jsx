import React from 'react'
import { useParams, Link } from 'react-router-dom'

export function DetailPage() {
    const { id } = useParams()

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h1 className="text-2xl font-bold mb-4">Детальная страница</h1>
                <p className="mb-4">ID контакта: {id}</p>
                <Link
                    to="/"
                    className="bg-black text-white px-4 py-2 rounded-2xl hover:opacity-80 transition"
                >
                    Назад
                </Link>
            </div>
        </div>
    )
}