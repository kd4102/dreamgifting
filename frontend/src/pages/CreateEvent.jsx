import { useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { actions, slugify } from '../lib/store'

const categories = ['Wedding', 'Birthday', 'Anniversary', 'Housewarming', 'Graduation', 'Baby Shower', 'Engagement', 'Retirement', 'Festival', 'Other']

export default function CreateEvent() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, control, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: { category: 'Wedding', dreams: [{ title: '', description: '', target: '' }] },
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'dreams' })

  const onSubmit = (v) => {
    try {
      const ev = actions.createEvent(user.id, { ...v, slug: slugify(v.slug) })
      navigate(`/events/${ev.id}`)
    } catch (e) { setError(e.message) }
  }
  const req = { required: 'This field is required.' }
  const Err = ({ n }) => errors[n] && <p className="mt-1 text-sm text-rose-deep">{errors[n].message}</p>

  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <h1 className="text-3xl font-bold">Create your event</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
        <div><label htmlFor="name" className="mb-1 block font-semibold">Event name</label>
          <input id="name" className="field" placeholder="Rahul & Priya's Wedding" {...register('name', { ...req, onBlur: (e) => setValue('slug', slugify(e.target.value), { shouldDirty: true }) })} /><Err n="name" /></div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div><label htmlFor="cat" className="mb-1 block font-semibold">Category</label>
            <select id="cat" className="field" {...register('category')}>{categories.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label htmlFor="date" className="mb-1 block font-semibold">Date</label>
            <input id="date" type="date" className="field" {...register('date', req)} /><Err n="date" /></div>
        </div>
        <div><label htmlFor="slug" className="mb-1 block font-semibold">Your link</label>
          <div className="flex items-center gap-2 text-sm"><span className="text-ink/60">/e/</span>
            <input id="slug" className="field" {...register('slug', { ...req, pattern: { value: /^[a-z0-9-]{3,}$/i, message: 'Use 3 or more letters, numbers or hyphens.' } })} /></div><Err n="slug" /></div>
        <div><label htmlFor="tag" className="mb-1 block font-semibold">Tagline (optional)</label>
          <input id="tag" className="field" {...register('tagline')} /></div>
        <div><label htmlFor="desc" className="mb-1 block font-semibold">Message to your guests</label>
          <textarea id="desc" rows={3} className="field" {...register('description', req)} /><Err n="description" /></div>

        <fieldset className="space-y-4">
          <legend className="text-xl font-bold">Your dreams</legend>
          {fields.map((f, i) => (
            <div key={f.id} className="rounded-2xl border border-ink/10 bg-white p-4">
              <input aria-label={`Dream ${i + 1} title`} className="field" placeholder="Honeymoon in Switzerland" {...register(`dreams.${i}.title`, req)} />
              <input aria-label={`Dream ${i + 1} description`} className="field mt-2" placeholder="A short description" {...register(`dreams.${i}.description`)} />
              <div className="mt-2 flex items-center gap-3">
                <input aria-label={`Dream ${i + 1} target in rupees`} type="number" min={0} className="field" placeholder="Target in ₹" {...register(`dreams.${i}.target`)} />
                {fields.length > 1 && <button type="button" onClick={() => remove(i)} className="text-sm text-rose-deep underline">Remove</button>}
              </div>
            </div>
          ))}
          <button type="button" className="btn-ghost" onClick={() => append({ title: '', description: '', target: '' })}>Add another dream</button>
        </fieldset>

        {error && <p role="alert" className="rounded-xl bg-rose/15 px-4 py-3 text-sm text-rose-deep">{error}</p>}
        <button className="btn-primary w-full">Create event</button>
      </form>
    </main>
  )
}
