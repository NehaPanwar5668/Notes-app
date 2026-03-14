import React, { useState } from 'react'
import { Trash2 } from 'lucide-react'

const App = () => {

  const [heading, setNotes] = useState('')
  const [task, setTask] = useState('')

  const [details, setDetails] = useState([])

  const formHandler = (e) => {
    e.preventDefault();

    const copyDetails = [...details];
    copyDetails.push({ heading, task })
    setDetails(copyDetails);

    setNotes('');
    setTask('');
  }

  const deleteNote = (idx) => {
    const copyDetails = [...details];
    copyDetails.splice(idx, 1);

    setDetails(copyDetails);
  }

  return (

    <div className='bg-black lg:flex h-screen text-white'>
      <form onSubmit={(e) => {
        formHandler(e);
      }}
        className='flex lg:w-1/2 gap-4 flex-col items-start p-10'>


        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input className='font-medium outline-none  border-2 w-full py-2 px-5 rounded'
          type="text"
          placeholder='Enter Notes Heading'
          value={heading} onChange={(e) => {
            setNotes(e.target.value);
          }}
        />


        <textarea type="text" value={task}
          onChange={(e) => {
            setTask(e.target.value);
          }}
          placeholder='Task Details'
          className=' font-medium  outline-none border-2 h-32 w-full  py-2 px-5 rounded'
        />


        <button className='  active:scale-95 cursor-pointer font-medium  outline-none border-2 w-full rounded bg-white text-black px-5 py-2'>Add Notes</button>
      </form>

      <div className=' lg:w-1/2 bg-black lg:border-l-2 p-10 '>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div id='yournotes' className='flex flex-wrap gap-4 mt-6 h-full overflow-auto  '>
          {details.map(function (e, idx) {

            return <div key={idx} className=' relative h-52 w-40 bg-cover rounded-xl text-black px-8 py-11 overflow-hidden bg-[url(https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png)]'>
              <h2 onClick={() => {deleteNote(idx); }} className='absolute bottom-0 right-0 p-2 text-red-600 cursor-pointer active:scale-95'><Trash2 /></h2>
              <h3 className='leading-tight  text-xl font-bold'>{e.heading}</h3>
              <p className='mt-2  leading-tight font-medium text-gray-500'>{e.task}</p></div>

          })}


        </div>
      </div>

    </div>
  )
}

export default App
