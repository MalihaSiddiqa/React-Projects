import { useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const genres = ['Action', 'Party', 'Puzzle', 'Simulation', 'Shooting', 'Sports']

const Profile = () => {
  const emptyFormData = {
    name: '',
    email: '',
    favoriteGenre: '',
    bio: '',
  }
  // const [profile, setprofile] = useState(() => JSON.parse(localStorage.getItem('profile')))
  const [profile, setprofile] = useLocalStorage('profile', null)
  const [formData, setformData] = useState(profile || emptyFormData)


  // useEffect(() => {
  //   localStorage.setItem('profile', JSON.stringify(profile))
  // }, [profile])

  const onChangeHandler = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value })
  }

  const onSubmitHandler = (e) => {
    e.preventDefault() 
    setprofile(formData)
  }

  return (
    <main className='mx-auto max-w-3xl p-4'>
      <h1 className='font-bold text-4xl mb-3 text-black dark:text-white'>Gamer profile</h1>

      <form className='space-y-4 rounded-lg border border-gray-200 bg-white p-6 dark:bg-slate-950 dark:border-slate-800 dark:text-white' onSubmit={onSubmitHandler}>
        <label className='block font-semibold text-gray-700 dark:text-white'>
          Name
          <input type="text" name='name' required value={formData.name} onChange={onChangeHandler}
              className='rounded-lg w-full border border-gray-200 dark:bg-slate-950 dark:border-slate-800 dark:text-gray-400 px-3 py-2 focus:border-orange-500 focus:outline-none'
          />
        </label>

        <label className='block font-semibold text-gray-700 dark:text-white'>
          Email
          <input type="email" name='email' required value={formData.email} onChange={onChangeHandler}
              className='rounded-lg w-full border border-gray-200  dark:bg-slate-950 dark:border-slate-800 dark:text-gray-400 px-3 py-2 focus:border-orange-500 focus:outline-none'
          />
        </label>

        <label className='block font-semibold text-gray-700 dark:text-white'>
          Favourite genre
          <select name="favoriteGenre" id="" required value={formData.favoriteGenre} onChange={onChangeHandler}
            className='rounded-lg w-full border border-gray-200 dark:bg-slate-950 dark:border-slate-800 dark:text-gray-400 px-3 py-2 focus:border-orange-500 focus:outline-none font-normal'
          >
            <option value="">Choose a genre</option>
            {genres.map( genre => ( <option key={genre} value={genre}>{genre}</option> ))}
            
          </select>
        </label>

        <label className='block font-semibold text-gray-700 dark:text-white'>
          Bio
          <textarea name="bio" value={formData.bio} rows={3} onChange={onChangeHandler} className='rounded-lg w-full border border-gray- dark:bg-slate-950 dark:border-slate-800 dark:text-gray-400 px-3 py-2 focus:border-orange-500 focus:outline-none'>

          </textarea>
        </label>

        <button type='submit'
          className='rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-600'
        >
          { profile ? 'Update profile' : 'Save profile'}
        </button>
      </form>


      {profile && 
        <div className='mt-4 bg-white border border-gray-200 p-6 rounded-lg dark:bg-slate-950 dark:border-slate-800'>
          <h2 className='text-2xl text-gray-600 font-bold dark:text-white'>{profile.name}</h2>
          <p className='text-gray-500 dark:text-gray-400'>{profile.email}</p>
          <p className='mt-2 text-gray-700 dark:text-gray-400'>Favourite genre: <span className='font-semibold text-orange-400'>{profile.favoriteGenre}</span> </p>
          <p className='mt-2 text-gray-700 dark:text-gray-400'>{profile.bio}</p>
        </div>}
    </main>
  )
}

export default Profile