import { Link, useParams } from 'react-router-dom'
import { useStore } from '@/store'
import NumberInput from '@/components/NumberInput'
import Avatar from '@/components/Avatar'

export default function PersonEdit() {
  const { id } = useParams<{ id: string }>()
  const person = useStore((state) => state.people.find((p) => p.id === Number(id)))
  const updatePersonAge = useStore((state) => state.updatePersonAge)

  if (!person) {
    return (
      <div>
        <p className="text-gray-600">Person not found</p>
        <Link to="/" className="text-violet-600 hover:underline text-sm">
          Back to list
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to="/" className="text-violet-600 hover:underline text-sm">
        &larr; Back
      </Link>

      <div className="flex items-center gap-4">
        <Avatar src="/img.png" alt={person.name} className="w-14 h-14" active />
        <div className="flex flex-col items-start gap-3">
          <label htmlFor="hours-input" className="text-base font-normal tracking-[0.3px] uppercase text-violet-500">
            {person.name.toUpperCase()} IS
          </label>
          <div className="flex items-center gap-3">
            <NumberInput
              id="hours-input"
              value={person.ageInHours}
              onChange={(v) => updatePersonAge(person.id, v)}
            />
            <span className="text-[18px] font-normal text-gray-900 whitespace-nowrap">hours old</span>
          </div>
        </div>
      </div>
    </div>
  )
}
