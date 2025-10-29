import React, { useState, useEffect, useCallback, useRef } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import { generateEvents } from './big-calendar-data'
import { Calendar, dayjsLocalizer } from 'react-big-calendar'
import dayjs from 'dayjs'
import 'dayjs/locale/ja'
import 'react-big-calendar/lib/css/react-big-calendar.css'

// FullCalendar Japanese locale (inline definition)
const jaLocale = {
  code: 'ja',
  buttonText: {
    prev: '前',
    next: '次',
    today: '今日',
    month: '月',
    week: '週',
    day: '日',
    list: 'リスト',
  },
  weekText: '週',
  allDayText: '終日',
  moreLinkText: function (n) {
    return '他 ' + n + ' 件'
  },
  noEventsText: 'イベントが表示できません',
}

// Create localizer function that can switch languages
const createLocalizer = language => {
  dayjs.locale(language === 'ja' ? 'ja' : 'en')
  return dayjsLocalizer(dayjs)
}

// Translation object
const translations = {
  en: {
    title: 'Calendar Performance Comparison',
    fullCalendar: 'FullCalendar',
    reactBigCalendar: 'React Big Calendar',
    regenerateEvents: 'Regenerate Events',
    generating: 'Generating...',
    numberOfEvents: 'Number of Events:',
    apply: 'Apply',
    fullCalendarPerformance: 'FullCalendar Performance',
    reactBigCalendarPerformance: 'React Big Calendar Performance',
    performanceComparison: 'Performance Comparison',
    eventGeneration: 'Event Generation:',
    renderTime: 'Render Time:',
    totalTime: 'Total Time:',
    eventsCount: 'Events Count:',
    eventsPerSecond: 'Events/Second (Render):',
    fasterEventGeneration: 'Faster Event Generation:',
    fasterRendering: 'Faster Rendering:',
    currentlyViewing: 'Currently Viewing:',
    loadingCalendar: 'Loading calendar...',
    language: 'Language:',
  },
  ja: {
    title: 'カレンダーパフォーマンス比較',
    fullCalendar: 'FullCalendar',
    reactBigCalendar: 'React Big Calendar',
    regenerateEvents: 'イベント再生成',
    generating: '生成中...',
    numberOfEvents: 'イベント数:',
    apply: '適用',
    fullCalendarPerformance: 'FullCalendar パフォーマンス',
    reactBigCalendarPerformance: 'React Big Calendar パフォーマンス',
    performanceComparison: 'パフォーマンス比較',
    eventGeneration: 'イベント生成:',
    renderTime: 'レンダー時間:',
    totalTime: '総時間:',
    eventsCount: 'イベント数:',
    eventsPerSecond: 'イベント/秒 (レンダー):',
    fasterEventGeneration: '高速イベント生成:',
    fasterRendering: '高速レンダリング:',
    currentlyViewing: '現在の表示:',
    loadingCalendar: 'カレンダーを読み込み中...',
    language: '言語:',
  },
}

export default function MyCalendar() {
  const [activeCalendar, setActiveCalendar] = useState('fullcalendar')
  const [events, setEvents] = useState([])
  const [eventCount, setEventCount] = useState(1000)
  const [language, setLanguage] = useState('en')
  const [performanceData, setPerformanceData] = useState({
    fullcalendar: { eventGeneration: 0, renderTime: 0, totalEvents: 0 },
    reactbigcalendar: { eventGeneration: 0, renderTime: 0, totalEvents: 0 },
  })
  const [isLoading, setIsLoading] = useState(false)
  const renderStartTime = useRef(0)

  // Translation helper
  const t = key => translations[language][key] || key

  // Create localizer based on current language
  const localizer = createLocalizer(language)

  // Measure event generation time
  const generateEventsWithTiming = useCallback(() => {
    const startTime = performance.now()
    const generatedEvents = generateEvents(eventCount)
    const endTime = performance.now()
    const generationTime = endTime - startTime

    setEvents(generatedEvents)

    setPerformanceData(prev => ({
      ...prev,
      [activeCalendar]: {
        ...prev[activeCalendar],
        eventGeneration: generationTime,
        totalEvents: generatedEvents.length,
      },
    }))

    return generatedEvents
  }, [activeCalendar, eventCount])

  // Measure render time
  useEffect(() => {
    if (events.length > 0) {
      renderStartTime.current = performance.now()
    }
  }, [events, activeCalendar])

  // This effect runs after the component has rendered
  useEffect(() => {
    if (events.length > 0 && renderStartTime.current > 0) {
      // Use setTimeout to ensure DOM has been updated
      const timeoutId = setTimeout(() => {
        const renderEndTime = performance.now()
        const renderTime = renderEndTime - renderStartTime.current

        setPerformanceData(prev => ({
          ...prev,
          [activeCalendar]: {
            ...prev[activeCalendar],
            renderTime: renderTime,
          },
        }))

        setIsLoading(false)
        renderStartTime.current = 0
      }, 0)

      return () => clearTimeout(timeoutId)
    }
  }, [events, activeCalendar])

  const handleCalendarSwitch = calendarType => {
    setIsLoading(true)
    setActiveCalendar(calendarType)
    // Generate new events for the selected calendar
    setTimeout(() => {
      generateEventsWithTiming()
    }, 10)
  }

  const handleRegenerateEvents = () => {
    setIsLoading(true)
    setTimeout(() => {
      generateEventsWithTiming()
    }, 10)
  }

  const handleEventCountChange = newCount => {
    setEventCount(newCount)
    setIsLoading(true)
    setTimeout(() => {
      generateEventsWithTiming()
    }, 10)
  }

  // Initialize events on component mount
  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      generateEventsWithTiming()
    }, 10)
  }, [generateEventsWithTiming])

  const formatTime = time => `${time.toFixed(2)}ms`
  const formatNumber = num => num.toLocaleString()

  console.log(performanceData)

  return (
    <div className='app-container'>
      {/* Header with Controls */}
      <div className='header'>
        <h1 className='title'>{t('title')}</h1>

        {/* Language and Calendar Switcher */}
        <div className='controls'>
          <div className='event-count-container'>
            <label htmlFor='language' className='event-count-label'>
              {t('language')}
            </label>
            <select
              id='language'
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className='event-count-select'
              disabled={isLoading}>
              <option value='en'>English</option>
              <option value='ja'>日本語</option>
            </select>
          </div>
        </div>

        {/* Calendar Switcher */}
        <div className='controls'>
          <button
            onClick={() => handleCalendarSwitch('fullcalendar')}
            className={`btn ${
              activeCalendar === 'fullcalendar'
                ? 'btn-primary'
                : 'btn-secondary'
            }`}
            disabled={isLoading}>
            {t('fullCalendar')}
          </button>
          <button
            onClick={() => handleCalendarSwitch('reactbigcalendar')}
            className={`btn ${
              activeCalendar === 'reactbigcalendar'
                ? 'btn-success'
                : 'btn-secondary'
            }`}
            disabled={isLoading}>
            {t('reactBigCalendar')}
          </button>
          <button
            onClick={handleRegenerateEvents}
            className='btn btn-accent'
            disabled={isLoading}>
            {isLoading ? t('generating') : t('regenerateEvents')}
          </button>
        </div>

        {/* Event Count Selector */}
        <div className='controls'>
          <div className='event-count-container'>
            <label htmlFor='eventCount' className='event-count-label'>
              {t('numberOfEvents')}
            </label>
            <select
              id='eventCount'
              value={eventCount}
              onChange={e => handleEventCountChange(Number(e.target.value))}
              className='event-count-select'
              disabled={isLoading}>
              <option value={100}>
                {language === 'ja' ? '100 イベント' : '100 Events'}
              </option>
              <option value={500}>
                {language === 'ja' ? '500 イベント' : '500 Events'}
              </option>
              <option value={1000}>
                {language === 'ja' ? '1,000 イベント' : '1,000 Events'}
              </option>
              <option value={2000}>
                {language === 'ja' ? '2,000 イベント' : '2,000 Events'}
              </option>
              <option value={5000}>
                {language === 'ja' ? '5,000 イベント' : '5,000 Events'}
              </option>
              <option value={10000}>
                {language === 'ja' ? '10,000 イベント' : '10,000 Events'}
              </option>
            </select>
            <input
              type='number'
              min='10'
              max='50000'
              value={eventCount}
              onChange={e => handleEventCountChange(Number(e.target.value))}
              className='event-count-input'
              placeholder={language === 'ja' ? 'カスタム数' : 'Custom count'}
              disabled={isLoading}
            />
            <button
              onClick={handleRegenerateEvents}
              className='btn btn-secondary'
              disabled={isLoading}
              style={{ fontSize: '12px', padding: '6px 12px' }}>
              {t('apply')}
            </button>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className='metrics-grid'>
          {/* FullCalendar Stats */}
          <div className='metric-card metric-card-primary'>
            <h3 className='metric-title metric-title-primary'>
              {t('fullCalendarPerformance')}
            </h3>
            <div>
              <div className='metric-row'>
                <span>{t('eventGeneration')}</span>
                <span className='metric-value'>
                  {formatTime(performanceData.fullcalendar.eventGeneration)}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('renderTime')}</span>
                <span className='metric-value'>
                  {formatTime(performanceData.fullcalendar.renderTime)}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('totalTime')}</span>
                <span className='metric-value metric-value-bold'>
                  {formatTime(
                    performanceData.fullcalendar.eventGeneration +
                      performanceData.fullcalendar.renderTime
                  )}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('eventsCount')}</span>
                <span className='metric-value'>
                  {formatNumber(performanceData.fullcalendar.totalEvents)}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('eventsPerSecond')}</span>
                <span className='metric-value'>
                  {performanceData.fullcalendar.renderTime > 0
                    ? formatNumber(
                        Math.round(
                          performanceData.fullcalendar.totalEvents /
                            (performanceData.fullcalendar.renderTime / 1000)
                        )
                      )
                    : '0'}
                </span>
              </div>
            </div>
          </div>

          {/* React Big Calendar Stats */}
          <div className='metric-card metric-card-success'>
            <h3 className='metric-title metric-title-success'>
              {t('reactBigCalendarPerformance')}
            </h3>
            <div>
              <div className='metric-row'>
                <span>{t('eventGeneration')}</span>
                <span className='metric-value'>
                  {formatTime(performanceData.reactbigcalendar.eventGeneration)}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('renderTime')}</span>
                <span className='metric-value'>
                  {formatTime(performanceData.reactbigcalendar.renderTime)}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('totalTime')}</span>
                <span className='metric-value metric-value-bold'>
                  {formatTime(
                    performanceData.reactbigcalendar.eventGeneration +
                      performanceData.reactbigcalendar.renderTime
                  )}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('eventsCount')}</span>
                <span className='metric-value'>
                  {formatNumber(performanceData.reactbigcalendar.totalEvents)}
                </span>
              </div>
              <div className='metric-row'>
                <span>{t('eventsPerSecond')}</span>
                <span className='metric-value'>
                  {performanceData.reactbigcalendar.renderTime > 0
                    ? formatNumber(
                        Math.round(
                          performanceData.reactbigcalendar.totalEvents /
                            (performanceData.reactbigcalendar.renderTime / 1000)
                        )
                      )
                    : '0'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Comparison */}
        {performanceData.fullcalendar.renderTime > 0 &&
          performanceData.reactbigcalendar.renderTime > 0 && (
            <div className='metric-card metric-card-gray'>
              <h3 className='metric-title metric-title-gray'>
                {t('performanceComparison')}
              </h3>
              <div className='comparison-grid'>
                <div>
                  <span>{t('fasterEventGeneration')}</span>
                  {performanceData.fullcalendar.eventGeneration <
                  performanceData.reactbigcalendar.eventGeneration ? (
                    <span className='winner-primary'>{t('fullCalendar')}</span>
                  ) : (
                    <span className='winner-success'>
                      {t('reactBigCalendar')}
                    </span>
                  )}
                </div>
                <div>
                  <span>{t('fasterRendering')}</span>
                  {performanceData.fullcalendar.renderTime <
                  performanceData.reactbigcalendar.renderTime ? (
                    <span className='winner-primary'>{t('fullCalendar')}</span>
                  ) : (
                    <span className='winner-success'>
                      {t('reactBigCalendar')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className='loading-container'>
          <div className='loading-spinner'></div>
          <span className='loading-text'>{t('loadingCalendar')}</span>
        </div>
      )}

      {/* Calendar Display */}
      {!isLoading && events.length > 0 && (
        <div className='calendar-container'>
          <h2 className='calendar-title'>
            {t('currentlyViewing')}{' '}
            {activeCalendar === 'fullcalendar'
              ? t('fullCalendar')
              : t('reactBigCalendar')}
          </h2>

          {activeCalendar === 'fullcalendar' ? (
            <FullCalendar
              plugins={[dayGridPlugin]}
              initialView='dayGridMonth'
              events={events}
              height={600}
              locale={language === 'ja' ? jaLocale : 'en'}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth',
              }}
            />
          ) : (
            <Calendar
              localizer={localizer}
              events={events}
              startAccessor='start'
              endAccessor='end'
              style={{ height: 600 }}
              showAllEvents={true}
              views={['month']}
              defaultView='month'
            />
          )}
        </div>
      )}
    </div>
  )
}
