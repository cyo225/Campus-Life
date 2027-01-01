import { describe, expect, test } from 'bun:test';
import { parseIcsCalendar, timeToPeriod } from '../src/utils/syllabusParser';

describe('timeToPeriod', () => {
  test('maps CYUT period boundaries', () => {
    expect(timeToPeriod('08:10')).toBe(1);
    expect(timeToPeriod('09:00')).toBe(1);
    expect(timeToPeriod('09:10')).toBe(2);
    expect(timeToPeriod('12:00')).toBe(4);
    expect(timeToPeriod('13:30')).toBe(5);
    expect(timeToPeriod('17:25')).toBe(9);
    expect(timeToPeriod('18:15')).toBe(9);
  });

  test('tolerates surrounding text and missing minutes', () => {
    expect(timeToPeriod(' 10:10 ')).toBe(3);
    expect(timeToPeriod('')).toBe(1);
  });
});

describe('parseIcsCalendar', () => {
  test('warns when there is no VEVENT', () => {
    const result = parseIcsCalendar('BEGIN:VCALENDAR\nEND:VCALENDAR');
    expect(result.courses).toHaveLength(0);
    expect(result.warnings).toHaveLength(1);
  });

  test('parses a weekly course event', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'BEGIN:VEVENT',
      'SUMMARY:資料結構',
      'LOCATION:T2-101',
      'DTSTART:20250915T081000',
      'DTEND:20250915T100000',
      'RRULE:FREQ=WEEKLY;BYDAY=MO',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\n');
    const result = parseIcsCalendar(ics);
    expect(result.courses).toHaveLength(1);
    expect(result.courses[0].name).toBe('資料結構');
    expect(result.courses[0].classroom).toBe('T2-101');
    expect(result.courses[0].dayOfWeek).toBe(1);
    expect(result.courses[0].startPeriod).toBe(1);
    expect(result.courses[0].endPeriod).toBe(2);
  });

  test('classifies exam and assignment events', () => {
    const ics = [
      'BEGIN:VEVENT',
      'SUMMARY:資料結構期末考',
      'DTSTART:20260105T081000',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'SUMMARY:程式作業繳交',
      'DTSTART:20260106T235900',
      'END:VEVENT',
    ].join('\n');
    const result = parseIcsCalendar(ics);
    expect(result.exams).toHaveLength(1);
    expect(result.exams[0].type).toBe('期末考');
    expect(result.assignments).toHaveLength(1);
    expect(result.assignments[0].completed).toBe(false);
  });
});
