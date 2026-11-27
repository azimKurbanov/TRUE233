
import React, { useState, useEffect, useRef } from 'react'
import Images from '../src/assets/Rectangle 60.png'

const STORAGE_KEY = 'true-club-form'

const countries = [
  { name: 'O‘zbekiston', code: '+998' },
  { name: 'Rossiya', code: '+7' },
  { name: 'AQSH', code: '+1' },
  { name: 'Turkiya', code: '+90' },
  { name: 'Qozog‘iston', code: '+7' },
  { name: 'Germaniya', code: '+49' },
]

const openOptions = [
  'Фитнес студия',
  'Фитнес клуб',
  'Домашний Спортзал',
  'Тренажерный Зал В Отеле, Санатории',
  'Корпоративный спортзал',
]

const timeOptions = [
  'В течение месяца',
  '1–3 месяца',
  '3–6 месяцев',
  'Более 6 месяцев',
]

const serviceOptions = [
  'Консультация',
  'Подбор Оборудования',
  'Расстановка Тренажеров На Плане',
  'Лизинг',
]

const callTimeOptions = [
  'Любое время',
  'Утром (09:00–12:00)',
  'Днём (12:00–17:00)',
  'Вечером (17:00–20:00)',
]

const formatPhone = (value, code) => {
  const digits = value.replace(/\D/g, '')
  if (code !== '+998') return digits.slice(0, 12)
  const d = digits.slice(0, 9)
  return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)]
    .filter(Boolean)
    .join(' ')
}

const loadDraft = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function OK() {
  const draft = useRef(loadDraft()).current
  const formRef = useRef(null)

  const [name, setName] = useState(draft.name || '')
  const [email, setEmail] = useState(draft.email || '')
  const [phone, setPhone] = useState(draft.phone || '')
  const [country, setCountry] = useState(draft.country || '+998')
  const [city, setCity] = useState(draft.city || '')
  const [openType, setOpenType] = useState(draft.openType || '')
  const [startTime, setStartTime] = useState(draft.startTime || '')
  const [services, setServices] = useState(draft.services || [])
  const [area, setArea] = useState(draft.area || '')
  const [budget, setBudget] = useState(draft.budget || '')
  const [callTime, setCallTime] = useState(draft.callTime || callTimeOptions[0])
  const [comment, setComment] = useState(draft.comment || '')
  const [agree, setAgree] = useState(false)
  const [file, setFile] = useState(null)
  const [filePreview, setFilePreview] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [submittedAt, setSubmittedAt] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          name, email, phone, country, city, openType,
          startTime, services, area, budget, callTime, comment,
        })
      )
    } catch {
    }
  }, [name, email, phone, country, city, openType, startTime, services, area, budget, callTime, comment])

  useEffect(() => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      setFilePreview(url)
      return () => URL.revokeObjectURL(url)
    }
    setFilePreview('')
  }, [file])

  const handleService = (service) => {
    setServices((prev) =>
      prev.includes(service) ? prev.filter((i) => i !== service) : [...prev, service]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setOrderNumber(String(Math.floor(1000 + Math.random() * 9000)))
    setSubmittedAt(new Date().toLocaleString('ru-RU'))
    setSubmitted(true)
  }

  const handleEdit = () => {
    setSubmitted(false)
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setPhone('')
    setCountry('+998')
    setCity('')
    setOpenType('')
    setStartTime('')
    setServices([])
    setArea('')
    setBudget('')
    setCallTime(callTimeOptions[0])
    setComment('')
    setAgree(false)
    setFile(null)
    setSubmitted(false)
    setOrderNumber('')
    setSubmittedAt('')
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const show = (value) => (submitted && value ? value : '—')

  return (
    <div>
      <div className='bg-[#01AEE7] flex justify-center items-center flex-col py-10'>
        <p className='text-[#FFF500] mb-2 text-2xl font-bold'>КЛУБ TRUE</p>
        <h1 className='font-bold text-4xl text-white text-center'>
          Открыть клуб вместе с TRUE
        </h1>
      </div>

      <div className='flex items-center justify-center'>
        <img src={Images} alt='' />
      </div>

      <div className='bg-gradient-to-t from-white via-[#D9D9D9] to-[#D9D9D9] py-10'>
        <h1 ref={formRef} className='font-bold text-4xl text-center'>
          Отправить заявку
        </h1>

        <form onSubmit={handleSubmit} className='max-w-3xl mx-auto px-5'>
          <div className='flex flex-col gap-3 mt-12'>
            <h1 className='text-2xl font-bold'>Ваше имя</h1>
            <input required type='text' value={name} onChange={(e) => setName(e.target.value)} placeholder='Имя' className='text-xl bg-transparent border-b border-black outline-none py-2' />
          </div>

          <div className='flex flex-col gap-3 mt-10'>
            <h1 className='text-2xl font-bold'>Е-mail:</h1>
            <input required type='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Е-mail' className='text-xl bg-transparent border-b border-black outline-none py-2' />
          </div>

          <div className='flex flex-col gap-3 mt-10'>
            <h1 className='text-2xl font-bold'>Номер телефона</h1>
            <div className='flex gap-3'>
              <select
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value)
                  setPhone(formatPhone(phone, e.target.value))
                }}
                className='bg-white border border-gray-400 rounded p-2 outline-none'
              >
                {countries.map((item, index) => (
                  <option key={index} value={item.code}>
                    {item.name} {item.code}
                  </option>
                ))}
              </select>

              <input required type='tel' value={phone} onChange={(e) => setPhone(formatPhone(e.target.value, country))} pattern={country === '+998' ? '\\d{2} \\d{3} \\d{2} \\d{2}' : '\\d{7,12}'} placeholder='99 999 99 99' className='flex-1 min-w-0 text-xl bg-transparent border-b border-black outline-none py-2' />
            </div>
          </div>

          <div className='flex flex-col gap-3 mt-10'>
            <h1 className='text-2xl font-bold'>Город</h1>
            <input required type='text' value={city} onChange={(e) => setCity(e.target.value)} placeholder='Город' className='text-xl bg-transparent border-b border-black outline-none py-2' />
          </div>

          <div className='mt-12'>
            <h1 className='text-2xl font-bold mb-5'>ХОТИТЕ ОТКРЫТЬ:</h1>
            <div className='flex flex-col gap-3'>
              {openOptions.map((item, index) => (
                <label key={index} className='flex items-center gap-2 cursor-pointer'>
                  <input type='radio' name='openType' checked={openType === item} onChange={() => setOpenType(item)} required className='w-4 h-4 accent-[#01AEE7]' />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <div className='mt-12'>
            <h1 className='text-2xl font-bold mb-5'>
              ПЛАНИРУЕМЫЙ СРОК ЗАПУСКА ПРОЕКТА:
            </h1>
            <div className='flex flex-col gap-3'>
              {timeOptions.map((item, index) => (
                <label key={index} className='flex items-center gap-2 cursor-pointer'>
                  <input type='radio' name='startTime' checked={startTime === item} onChange={() => setStartTime(item)} required className='w-4 h-4 accent-[#01AEE7]' />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <div className='mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8'>
            <div className='flex flex-col gap-3'>
              <h1 className='text-2xl font-bold'>ПЛОЩАДЬ (м²)</h1>
              <input
                type='number'
                min='1'
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder='Например: 250'
                className='text-xl bg-transparent border-b border-black outline-none py-2'
              />
            </div>

            <div className='flex flex-col gap-3'>
              <h1 className='text-2xl font-bold'>БЮДЖЕТ</h1>
              <input
                type='text'
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder='Например: $50 000'
                className='text-xl bg-transparent border-b border-black outline-none py-2'
              />
            </div>
          </div>

          <div className='mt-12'>
            <h1 className='text-2xl font-bold mb-5'>КАКИЕ УСЛУГИ ВАС ИНТЕРЕСУЮТ:</h1>
            <div className='flex flex-col gap-3'>
              {serviceOptions.map((item, index) => (
                <label key={index} className='flex items-center gap-2 cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={services.includes(item)}
                    onChange={() => handleService(item)}
                    className='w-4 h-4 accent-[#01AEE7]'
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <div className='mt-12 flex flex-col gap-3'>
            <h1 className='text-2xl font-bold'>УДОБНОЕ ВРЕМЯ ДЛЯ ЗВОНКА</h1>
            <select
              value={callTime}
              onChange={(e) => setCallTime(e.target.value)}
              className='bg-white border border-gray-400 rounded p-2 outline-none max-w-xs'
            >
              {callTimeOptions.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className='mt-12'>
            <h1 className='text-2xl font-bold mb-5'>ЗАГРУЗИТЬ ПЛАН ПОМЕЩЕНИЯ</h1>

            <label className='bg-[#01AEE7] text-white px-5 py-3 font-bold cursor-pointer inline-block'>
              ADD FILES
              <input
                type='file'
                accept='image/*,.pdf'
                onChange={(e) => setFile(e.target.files[0] || null)}
                className='hidden'
              />
            </label>

            {file && (
              <div className='mt-3 flex items-center gap-4'>
                {filePreview && (
                  <img
                    src={filePreview}
                    alt='План помещения'
                    className='w-24 h-24 object-cover rounded border border-gray-400'
                  />
                )}
                <p>{file.name}</p>
                <button
                  type='button'
                  onClick={() => setFile(null)}
                  className='text-red-600 font-bold'
                >
                  Удалить
                </button>
              </div>
            )}
          </div>

          <div className='mt-12'>
            <h1 className='text-2xl font-bold mb-5'>КОММЕНТАРИЙ</h1>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className='w-full bg-transparent border-b border-black outline-none resize-none h-24'
            />
          </div>

          <label className='flex items-start gap-2 cursor-pointer mt-10'>
            <input
              required
              type='checkbox'
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className='w-4 h-4 mt-1 accent-[#01AEE7]'
            />
            Согласен на обработку персональных данных
          </label>

          <div className='flex justify-center mt-10'>
            <button
              type='submit'
              className='bg-[#01AEE7] text-white font-bold text-xl px-12 py-3 hover:bg-[#008fbe] transition'
            >
              ОТПРАВИТЬ
            </button>
          </div>
        </form>

        <div className='max-w-3xl mx-auto mt-12 mb-10 p-8 bg-white rounded-2xl shadow-lg'>
          <h1 className='text-3xl font-bold text-center mb-2'>Ваша заявка</h1>

          {submitted && (
            <p className='text-center text-gray-500 mb-8'>
              № {orderNumber} · {submittedAt}
            </p>
          )}
          {!submitted && <div className='mb-8' />}

          <div className='flex flex-col gap-5 text-xl'>
            <p><b>Имя:</b> {show(name)}</p>
            <p><b>Email:</b> {show(email)}</p>
            <p><b>Телефон:</b> {show(phone && `${country} ${phone}`)}</p>
            <p><b>Город:</b> {show(city)}</p>
            <p><b>Хотите открыть:</b> {show(openType)}</p>
            <p><b>Срок запуска:</b> {show(startTime)}</p>
            <p><b>Площадь:</b> {show(area && `${area} м²`)}</p>
            <p><b>Бюджет:</b> {show(budget)}</p>
            <p><b>Время звонка:</b> {show(callTime)}</p>

            <div>
              <b>Услуги:</b>{' '}
              {submitted && services.length > 0 ? (
                <ul className='list-disc ml-8 mt-2'>
                  {services.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                '—'
              )}
            </div>

            <div>
              <b>Файл:</b> {submitted ? (file ? file.name : 'Не загружен') : '—'}
              {submitted && filePreview && (
                <img
                  src={filePreview}
                  alt='План помещения'
                  className='mt-3 max-h-48 rounded border border-gray-300'
                />
              )}
            </div>

            <p><b>Комментарий:</b> {show(comment)}</p>
          </div>

          {submitted && (
            <>
              <p className='text-green-600 font-bold text-center mt-10'>
                Заявка успешно заполнена!
              </p>

              <div className='flex flex-wrap justify-center gap-4 mt-6'>
                <button
                  type='button'
                  onClick={handleEdit}
                  className='border-2 border-[#01AEE7] text-[#01AEE7] font-bold px-8 py-3 hover:bg-[#01AEE7] hover:text-white transition'
                >
                  ИЗМЕНИТЬ
                </button>
                <button
                  type='button'
                  onClick={handleReset}
                  className='bg-[#01AEE7] text-white font-bold px-8 py-3 hover:bg-[#008fbe] transition'
                >
                  НОВАЯ ЗАЯВКА
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default OK
