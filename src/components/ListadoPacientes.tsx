import { useState } from 'react'
import { usePacienteStore } from '../store/store'
import type { Patient } from '../types'

const ListadoPacientes = () => {
    const pacientes = usePacienteStore(state => state.pacientes)
    const eliminarPaciente = usePacienteStore(state => state.eliminarPaciente)
    const [pacienteAEliminar, setPacienteAEliminar] = useState<Patient | null>(null)
    const [toastVisible, setToastVisible] = useState(false)

    const abrirModalEliminacion = (paciente: Patient) => {
        setPacienteAEliminar(paciente)
    }

    const cerrarModalEliminacion = () => {
        setPacienteAEliminar(null)
    }

    const confirmarEliminacion = () => {
        if (!pacienteAEliminar) return

        eliminarPaciente(pacienteAEliminar.id)
        setPacienteAEliminar(null)
        setToastVisible(true)

        window.setTimeout(() => {
            setToastVisible(false)
        }, 2500)
    }

    // Importar la funcion del store
    const establecerPacienteActivo =
        usePacienteStore((state) => state.establecerPacienteActivo)
    // Manejador del click
    const handleClickEditar = (paciente: Patient) => {
        establecerPacienteActivo(paciente) // Enviar el objeto completo
    }

    return (
        <>
            <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll px-5">
                <h2 className="font-black text-3xl text-center">Listado Pacientes</h2>

                {pacientes.length === 0 ? (
                    <p className="text-xl mt-5 mb-10 text-center">
                        No hay pacientes aún
                    </p>
                ) : (
                    pacientes.map(paciente => (
                        <div
                            key={paciente.id}
                            className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl"
                        >
                            <p className="font-bold mb-3 text-gray-700 uppercase">
                                Nombre: <span className="font-normal normal-case">{paciente.name}</span>
                            </p>
                            <p className="font-bold mb-3 text-gray-700 uppercase">
                                Dueño: <span className="font-normal normal-case">{paciente.caretaker}</span>
                            </p>
                            <p className="font-bold mb-3 text-gray-700 uppercase">
                                Email: <span className="font-normal normal-case">{paciente.email}</span>
                            </p>
                            <p className="font-bold mb-3 text-gray-700 uppercase">
                                Alta: <span className="font-normal normal-case">{paciente.date}</span>
                            </p>
                            <p className="font-bold mb-3 text-gray-700 uppercase">
                                Síntomas: <span className="font-normal normal-case">{paciente.symptoms}</span>
                            </p>

                            <div className="mt-8 flex justify-end">
                                <button
                                    type="button"
                                    className="bg-red-600 text-white px-4 py-2 rounded-md font-bold uppercase text-sm hover:bg-red-700 transition-colors"
                                    onClick={() => abrirModalEliminacion(paciente)}
                                >
                                    Eliminar
                                </button>
                                <button
                                    type="button"
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md font-bold uppercase text-sm hover:bg-blue-700 transition-colors ml-2"
                                    onClick={() => handleClickEditar(paciente)}
                                >
                                    Editar
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {pacienteAEliminar && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
                        <h3 className="text-2xl font-black text-gray-800">Confirmar eliminación</h3>
                        <p className="mt-4 text-gray-600">
                            Estás por eliminar al paciente{' '}
                            <span className="font-bold text-gray-900">{pacienteAEliminar.name}</span>.
                        </p>
                        <p className="mt-2 text-gray-600">Esta acción no se puede deshacer.</p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                className="px-4 py-2 rounded-md border border-gray-300 font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
                                onClick={cerrarModalEliminacion}
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                className="px-4 py-2 rounded-md bg-red-600 font-semibold text-white hover:bg-red-700 transition-colors"
                                onClick={confirmarEliminacion}
                            >
                                Sí, eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {toastVisible && (
                <div className="fixed right-4 top-4 z-[60] rounded-lg bg-emerald-600 px-4 py-3 text-white shadow-lg">
                    Paciente eliminado correctamente.
                </div>
            )}
        </>
    )
}

export default ListadoPacientes